import RHFForm from "../../components/common/RHFForm.jsx";

import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  ArrowLeft,
  CalendarDays,
  Check,
  MessageCircle,
  Users,
  Eye,
} from "lucide-react";

import WhatsAppLayout from "./components/WhatsAppLayout";

import {
  getAccounts,
  getTemplates,
  getContacts,
  addCampaign,
  generateCampaignId,
} from "./whatsappStorage";

import {
  showSuccess,
  showError,
} from "../../components/Toast";

// Helpers
const getContactName = (contact) =>
  contact.name ||
  contact.customerName ||
  contact.companyName ||
  contact.partyName ||
  "Unknown Contact";

const getContactPhone = (contact) =>
  contact.phone ||
  contact.mobile ||
  contact.mobileNo ||
  contact.phoneNumber ||
  contact.whatsappNumber ||
  contact.contactNumber ||
  "";

const getAccountName = (account) =>
  account.accountName ||
  account.name ||
  account.businessName ||
  account.phoneNumber ||
  account.phone ||
  "WhatsApp Account";

const getTemplateName = (template) =>
  template.templateName ||
  template.name ||
  template.title ||
  "Untitled Template";

const getTemplateBody = (template) =>
  template.body ||
  template.message ||
  template.content ||
  template.bodyText ||
  "";

// Date helper
const getLocalDateTime = () => {
  const date = new Date();
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());

  return date.toISOString().slice(0, 16);
};

export default function CreateCampaign() {
  const navigate = useNavigate();

  const [accounts, setAccounts] = useState([]);
  const [templates, setTemplates] = useState([]);
  const [contacts, setContacts] = useState([]);

  const [campaignName, setCampaignName] = useState("");
  const [accountIndex, setAccountIndex] = useState("");
  const [templateIndex, setTemplateIndex] = useState("");
  const [message, setMessage] = useState("");

  const [selectedContacts, setSelectedContacts] = useState([]);
  const [scheduleDate, setScheduleDate] = useState("");
  const [searchContact, setSearchContact] = useState("");

  const [showPreview, setShowPreview] = useState(false);

  // Load LocalStorage data
  const loadData = () => {
    setAccounts(getAccounts());
    setTemplates(getTemplates());
    setContacts(getContacts());
  };

  useEffect(() => {
    loadData();
  }, []);

  // Selected account
  const selectedAccount = useMemo(
    () => accounts[Number(accountIndex)],
    [accounts, accountIndex]
  );

  // Selected template
  const selectedTemplate = useMemo(
    () => templates[Number(templateIndex)],
    [templates, templateIndex]
  );

  // Filter contacts
  const filteredContacts = useMemo(() => {
    return contacts.filter((contact) => {
      const name = getContactName(contact).toLowerCase();
      const phone = getContactPhone(contact).toLowerCase();

      const search = searchContact.toLowerCase();

      return name.includes(search) || phone.includes(search);
    });
  }, [contacts, searchContact]);

  // Select template
  const handleTemplateChange = (value) => {
    setTemplateIndex(value);

    if (value === "") {
      setMessage("");
      return;
    }

    const template = templates[Number(value)];

    setMessage(getTemplateBody(template));
  };

  // Select one contact
  const handleContactSelect = (index) => {
    setSelectedContacts((previous) =>
      previous.includes(index)
        ? previous.filter((item) => item !== index)
        : [...previous, index]
    );
  };

  // Select all filtered contacts
  const handleSelectAll = () => {
    const visibleIndexes = filteredContacts.map((contact) =>
      contacts.indexOf(contact)
    );

    const allSelected = visibleIndexes.every((index) =>
      selectedContacts.includes(index)
    );

    if (allSelected) {
      setSelectedContacts((previous) =>
        previous.filter((index) => !visibleIndexes.includes(index))
      );
    } else {
      setSelectedContacts((previous) =>
        [...new Set([...previous, ...visibleIndexes])]
      );
    }
  };

  // Save campaign
  const handleSaveCampaign = (status) => {
    if (!campaignName.trim()) {
      showError("Please enter campaign name");
      return;
    }

    if (status === "Scheduled") {
      if (accountIndex === "" || !selectedAccount) {
        showError("Please select WhatsApp account");
        return;
      }

      if (templateIndex === "" || !selectedTemplate) {
        showError("Please select an approved template");
        return;
      }

      if (!message.trim()) {
        showError("Please enter campaign message");
        return;
      }

      if (selectedContacts.length === 0) {
        showError("Please select at least one contact");
        return;
      }

      if (!scheduleDate) {
        showError("Please select schedule date and time");
        return;
      }

      if (new Date(scheduleDate).getTime() <= Date.now()) {
        showError("Please select a future date and time");
        return;
      }
    }

    const recipients = selectedContacts.map((index) => {
      const contact = contacts[index];

      return {
        id: contact.id || contact.customerId || "",
        name: getContactName(contact),
        phone: getContactPhone(contact),
        optIn: contact.optIn ?? contact.whatsappOptIn ?? null,
      };
    });

    if (
      status === "Scheduled" &&
      recipients.some((recipient) => !recipient.phone)
    ) {
      showError("Some selected contacts do not have phone numbers");
      return;
    }

    const campaign = {
      id: Date.now(),
      campaignId: generateCampaignId(),

      campaignName: campaignName.trim(),
      name: campaignName.trim(),

      accountName: selectedAccount
        ? getAccountName(selectedAccount)
        : "",

      accountId: selectedAccount
        ? selectedAccount.id || selectedAccount.accountId || ""
        : "",

      templateName: selectedTemplate
        ? getTemplateName(selectedTemplate)
        : "",

      templateId: selectedTemplate
        ? selectedTemplate.id || selectedTemplate.templateId || ""
        : "",

      message: message.trim(),

      recipients,
      totalRecipients: recipients.length,

      scheduleDate: status === "Scheduled" ? scheduleDate : "",
      status,

      sentCount: 0,
      deliveredCount: 0,
      readCount: 0,
      failedCount: 0,

      createdAt: new Date().toISOString(),
      createdDate: new Date().toISOString(),

      createdBy:
        JSON.parse(localStorage.getItem("loggedInUser") || "null")?.name ||
        "Admin",
    };

    const saved = addCampaign(campaign);

    if (saved) {
      showSuccess(
        status === "Draft"
          ? "Campaign saved as draft"
          : "Campaign scheduled successfully"
      );

      navigate("/whatsapp/campaigns");
    } else {
      showError("Unable to save campaign");
    }
  };

  const allVisibleSelected =
    filteredContacts.length > 0 &&
    filteredContacts.every((contact) =>
      selectedContacts.includes(contacts.indexOf(contact))
    );

  return (
    <WhatsAppLayout>
      <RHFForm
        onSubmit={(event) => {
          const submitStatus = event?.nativeEvent?.submitter?.value || "Draft";
          handleSaveCampaign(submitStatus);
        }}
        className="space-y-6"
        rules={{ campaignName: { required: "Campaign name is required." } }}
      >

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold">
              Create WhatsApp Campaign
            </h1>

            <p className="text-sm text-gray-500 mt-1">
              Create and schedule your WhatsApp marketing campaign.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate("/whatsapp/campaigns")}
            className="global-btn flex items-center justify-center gap-2"
          >
            <ArrowLeft size={17} />
            Back
          </button>
        </div>

        {/* Campaign Information */}
        <div className="global-card p-5 space-y-5">
          <h2 className="text-lg font-semibold">
            Campaign Information
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            <div>
              <label className="block text-sm font-medium mb-2">
                Campaign Name *
              </label>

              <input
                type="text"
                name="campaignName"
                required
                value={campaignName}
                onChange={(e) => setCampaignName(e.target.value)}
                placeholder="Enter campaign name"
                className="global-input w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                WhatsApp Account
              </label>

              <select
                name="accountIndex"
                value={accountIndex}
                onChange={(e) => setAccountIndex(e.target.value)}
                className="global-input w-full"
              >
                <option value="">Select WhatsApp Account</option>

                {accounts.map((account, index) => (
                  <option key={account.id || index} value={index}>
                    {getAccountName(account)}
                  </option>
                ))}
              </select>

              {accounts.length === 0 && (
                <p className="text-xs text-orange-600 mt-2">
                  No WhatsApp accounts found. Add an account first.
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                WhatsApp Template
              </label>

              <select
                name="templateIndex"
                value={templateIndex}
                onChange={(e) => handleTemplateChange(e.target.value)}
                className="global-input w-full"
              >
                <option value="">Select Template</option>

                {templates.map((template, index) => (
                  <option key={template.id || index} value={index}>
                    {getTemplateName(template)}
                  </option>
                ))}
              </select>

              {templates.length === 0 && (
                <p className="text-xs text-orange-600 mt-2">
                  No templates found. Create a template first.
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Schedule Date & Time
              </label>

              <input
                type="datetime-local"
                value={scheduleDate}
                min={getLocalDateTime()}
                onChange={(e) => setScheduleDate(e.target.value)}
                className="global-input w-full"
              />
            </div>

          </div>
        </div>

        {/* Message */}
        <div className="global-card p-5 space-y-4">
          <div className="flex items-center gap-2">
            <MessageCircle className="text-purple-600" size={21} />

            <h2 className="text-lg font-semibold">
              Campaign Message
            </h2>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Message Content *
            </label>

            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={5}
              placeholder="Write your campaign message here..."
              className="global-input w-full resize-y"
            />

            <p className="text-xs text-gray-500 mt-2">
              Select a template to automatically load its message.
              For actual API campaigns, use an approved WhatsApp template
              where required.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowPreview(!showPreview)}
            className="global-btn flex items-center gap-2"
          >
            <Eye size={17} />
            {showPreview ? "Hide Preview" : "Preview Message"}
          </button>

          {showPreview && (
            <div className="border border-gray-200 p-4 bg-gray-50 max-w-lg">
              <p className="text-xs text-gray-500 mb-2">
                MESSAGE PREVIEW
              </p>

              <div className="bg-white border border-gray-200 p-4 whitespace-pre-wrap text-sm">
                {message || "Your message preview will appear here."}
              </div>
            </div>
          )}
        </div>

        {/* Audience Selection */}
        <div className="global-card p-5 space-y-4">

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center gap-2">
              <Users size={21} className="text-purple-600" />

              <div>
                <h2 className="text-lg font-semibold">
                  Select Audience
                </h2>

                <p className="text-sm text-gray-500">
                  Select customers from your saved customer list.
                </p>
              </div>
            </div>

            <span className="text-sm font-semibold text-purple-700">
              {selectedContacts.length} Selected
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={searchContact}
              onChange={(e) => setSearchContact(e.target.value)}
              placeholder="Search customer name or phone..."
              className="global-input w-full"
            />

            <button
              type="button"
              onClick={loadData}
              className="global-btn"
            >
              Refresh Data
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="global-table w-full">

              <thead>
                <tr>
                  <th>
                    <input
                      type="checkbox"
                      checked={allVisibleSelected}
                      onChange={handleSelectAll}
                    />
                  </th>

                  <th>Customer Name</th>
                  <th>Phone Number</th>
                  <th>WhatsApp Opt-in</th>
                </tr>
              </thead>

              <tbody>
                {filteredContacts.length > 0 ? (
                  filteredContacts.map((contact) => {
                    const index = contacts.indexOf(contact);

                    const phone = getContactPhone(contact);

                    const isSelected =
                      selectedContacts.includes(index);

                    const optIn =
                      contact.optIn ?? contact.whatsappOptIn;

                    return (
                      <tr key={contact.id || contact.customerId || index}>
                        <td>
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => handleContactSelect(index)}
                          />
                        </td>

                        <td className="font-medium">
                          {getContactName(contact)}
                        </td>

                        <td>{phone || "No phone number"}</td>

                        <td>
                          {optIn === true || optIn === "Yes" ? (
                            <span className="text-green-600">
                              Yes
                            </span>
                          ) : optIn === false || optIn === "No" ? (
                            <span className="text-red-600">
                              No
                            </span>
                          ) : (
                            <span className="text-gray-500">
                              Not recorded
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="4" className="text-center py-10 text-gray-500">
                      No contacts found. Add customers first.
                    </td>
                  </tr>
                )}
              </tbody>

            </table>
          </div>

          <div className="text-sm text-gray-500">
            Total Contacts: {contacts.length}
          </div>

          <p className="text-xs text-orange-700">
            Before sending, verify that every recipient has explicitly
            opted in to receive WhatsApp messages. Do not send to contacts
            without valid consent.
          </p>
        </div>

        {/* Summary */}
        <div className="global-card p-5">
          <h2 className="text-lg font-semibold mb-4">
            Campaign Summary
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <p className="text-sm text-gray-500">Campaign Name</p>
              <p className="font-semibold mt-1">
                {campaignName || "-"}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">WhatsApp Account</p>
              <p className="font-semibold mt-1">
                {selectedAccount ? getAccountName(selectedAccount) : "-"}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Total Recipients</p>
              <p className="font-semibold mt-1">
                {selectedContacts.length}
              </p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row justify-end gap-3">

          <button
            type="submit"
            value="Draft"
            className="global-btn flex items-center justify-center gap-2"
          >
            <Check size={17} />
            Save as Draft
          </button>

          <button
            type="submit"
            value="Scheduled"
            className="global-btn flex items-center justify-center gap-2"
          >
            <CalendarDays size={17} />
            Schedule Campaign
          </button>

        </div>

      </RHFForm>
    </WhatsAppLayout>
  );
}
