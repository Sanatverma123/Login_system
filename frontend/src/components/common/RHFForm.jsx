import { Children, cloneElement, isValidElement } from "react";
import { useForm } from "react-hook-form";

const getDefaultRules = (field) => {
  const rules = {};
  const { name, type, required, min, max, minLength, maxLength } = field.props;

  if (required) rules.required = `${name || "This field"} is required.`;
  if (type === "email" || name === "email") {
    rules.pattern = {
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: "Enter a valid email address.",
    };
  }
  if (type === "tel" || name === "phone" || name === "mobile" || name === "phoneNumber") {
    rules.pattern = name === "mobile"
      ? { value: /^\d{10}$/, message: "Mobile number must be exactly 10 digits." }
      : { value: /^[+()\d\s.-]{7,20}$/, message: "Enter a valid phone number." };
  }
  if ((name === "password" || name === "next") && required) {
    rules.minLength = { value: 6, message: "Password must contain at least 6 characters." };
  }
  if (type === "number" || name === "rate" || name === "quantity") {
    rules.min = { value: min === undefined ? 0 : Number(min), message: `Minimum value is ${min ?? 0}.` };
    if (max !== undefined) rules.max = { value: Number(max), message: `Maximum value is ${max}.` };
  }
  if (minLength !== undefined) rules.minLength = { value: Number(minLength), message: `Enter at least ${minLength} characters.` };
  if (maxLength !== undefined) rules.maxLength = { value: Number(maxLength), message: `Enter no more than ${maxLength} characters.` };
  return rules;
};

function flattenErrors(errors, prefix = "") {
  return Object.entries(errors).flatMap(([key, value]) => {
    const name = prefix ? `${prefix}.${key}` : key;
    if (value?.message) return [{ name, message: value.message }];
    if (value && typeof value === "object") return flattenErrors(value, name);
    return [];
  });
}

export default function RHFForm({
  children,
  onSubmit,
  rules = {},
  className = "",
  ...formProps
}) {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({ mode: "onTouched", reValidateMode: "onChange", shouldUnregister: true });


  const bindChildren = (nodes) =>
    Children.map(nodes, (child) => {
      if (!isValidElement(child)) return child;

      const tag = typeof child.type === "string" ? child.type : "";
      const name = child.props.name;
      const isField = ["input", "select", "textarea"].includes(tag) && name && !["button", "submit", "reset"].includes(child.props.type);

      const nestedChildren = child.props.children
        ? bindChildren(child.props.children)
        : child.props.children;

      if (!isField) {
        return cloneElement(child, undefined, nestedChildren);
      }

      const validation = {
        ...getDefaultRules(child),
        ...(rules[name] || {}),
      };
      const field = register(name, validation);
      const originalOnChange = child.props.onChange;
      const originalOnBlur = child.props.onBlur;
      const originalRef = child.props.ref;
      const fieldError = name.split(".").reduce((current, part) => current?.[part], errors);

      return cloneElement(child, {
        ...field,
        ref: (node) => {
          field.ref(node);
          if (typeof originalRef === "function") originalRef(node);
          else if (originalRef && typeof originalRef === "object") originalRef.current = node;
        },
        onChange: (event) => {
          field.onChange(event);
          originalOnChange?.(event);
        },
        onBlur: (event) => {
          field.onBlur(event);
          originalOnBlur?.(event);
        },
        "aria-invalid": Boolean(fieldError),
        title: fieldError?.message || child.props.title,
        className: `${child.props.className || ""} ${fieldError ? "!border-red-500 focus:!border-red-500" : ""}`.trim(),
      }, nestedChildren);
    });

  const errorList = flattenErrors(errors);

  return (
    <form
      {...formProps}
      noValidate
      className={className}
      onSubmit={(event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        for (const [fieldName, fieldValue] of formData.entries()) {
          if (!(typeof File !== "undefined" && fieldValue instanceof File)) {
            setValue(fieldName, fieldValue, { shouldValidate: true, shouldDirty: true });
          }
        }
        handleSubmit((data, submitEvent) => onSubmit?.(submitEvent, data))(event);
      }}
      aria-busy={isSubmitting}
    >
      {errorList.length > 0 && (
        <div
          role="alert"
          aria-live="polite"
          className="mb-5 border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          <p className="mb-1 font-semibold">Please correct the following fields:</p>
          <ul className="list-inside list-disc">
            {errorList.map((error) => (
              <li key={error.name}>{error.message}</li>
            ))}
          </ul>
        </div>
      )}
      {bindChildren(children)}
    </form>
  );
}
