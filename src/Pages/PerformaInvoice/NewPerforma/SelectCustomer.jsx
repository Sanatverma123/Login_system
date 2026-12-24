import { UserRound, Phone, Mail } from "lucide-react";

export default function SelectCustomer({
  customers = [],
  formData,
  handleCustomerChange,
  getCustomerName,
}) {
  // Selected customer ki complete details
  const selectedCustomer = customers.find(
    (customer) => String(customer.id) === String(formData?.customerId),
  );

  // Different customer data structures support
  const mobileNumber =
    selectedCustomer?.phone ||
    selectedCustomer?.mobile ||
    selectedCustomer?.mobileNumber ||
    selectedCustomer?.phoneNumber ||
    "";

  const email = selectedCustomer?.email || selectedCustomer?.emailAddress || "";

  return (
    <div className="global-card p-5 sm:p-7">
    
      
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        
        {/* LEFT SECTION */}
        <div>
          <label className="mb-2 block text-sm font-semibold">
            Select Customer <span className="text-red-500">*</span>
          </label>

          <select
            name="customerId"
            value={formData.customerId}
            onChange={handleCustomerChange}
            className="global-input"
            required
          >
            <option value="">Select Customer</option>

            {customers.map((customer) => (
              <option key={customer.id} value={customer.id}>
                {getCustomerName(customer)}
              </option>
            ))}
          </select>

          {customers.length === 0 && (
            <p className="mt-2 text-sm text-red-500">
              No customers found. Please add a customer first.
            </p>
          )}

          {/* SELECTED CUSTOMER */}
          {selectedCustomer && (
            <div className="mt-5 global-input">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[var(--primary)] text-white">
                  <UserRound size={21} />
                </div>

                <div className="min-w-0">
                  <p className="text-xs text-[var(--app-muted)]">
                    Selected Customer
                  </p>

                  <h3 className="truncate font-semibold">
                    {getCustomerName(selectedCustomer)}
                  </h3>
                </div>
              </div>
            </div>
          )}
        </div>
        {/* RIGHT SECTION */}
        {selectedCustomer && (
          <div className="flex flex-col gap-4">
            {/* MOBILE NUMBER */}
            <div className="flex global-input min-h-[100px]  gap-4 ">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[var(--primary)] text-white">
                <Phone size={20} />
              </div>

              <div className="min-w-0">
                <p className="text-xs text-[var(--app-muted)]">Mobile Number</p>

                <p className="mt-1 break-all text-sm font-semibold">
                  {mobileNumber || "Mobile number not available"}
                </p>
              </div>
            </div>

            {/* EMAIL ADDRESS */}
            <div className="flex gap-4 border global-input">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[var(--primary)] text-white">
                <Mail size={20} />
              </div>

              <div className="min-w-0">
                <p className="text-xs text-[var(--app-muted)]">Email Address</p>

                <p className="mt-1 break-all text-sm font-semibold">
                  {email || "Email address not available"}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
