import RHFForm from "../../components/common/RHFForm.jsx";
import DataTable from "../../components/common/DataTable.jsx";
import { confirmDelete } from "../../components/ConfirmDeleteModal/ConfirmDeleteModal.jsx";


import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Plus,
  Search,
  Edit,
  Trash2,
  FileText,
  X,
  Save,
  Eye,
} from "lucide-react";

import WhatsAppLayout from "./components/WhatsAppLayout";

import {
  getTemplates,
  saveTemplates,
} from "./whatsappStorage";

import {
  showSuccess,
  showError,
} from "../../components/Toast";

const emptyTemplate = {
  templateName: "",
  category: "MARKETING",
  language: "en",
  header: "",
  body: "",
  footer: "",
  buttons: "",
  status: "Draft",
};

export default function Templates() {
  const navigate = useNavigate();

  const [templates, setTemplates] = useState([]);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [previewTemplate, setPreviewTemplate] = useState(null);

  const [formData, setFormData] = useState(emptyTemplate);

  // Load templates
  const loadTemplates = () => {
    setTemplates(getTemplates());
  };

  useEffect(() => {
    loadTemplates();
  }, []);

  // Update form fields
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Open create modal
  const handleCreate = () => {
    setEditingId(null);
    setFormData(emptyTemplate);
    setShowModal(true);
  };

  // Open edit modal
  const handleEdit = (template) => {
    setEditingId(template.id);

    setFormData({
      ...emptyTemplate,
      ...template,
    });

    setShowModal(true);
  };

  // Save template
  const handleSave = (e) => {
    e.preventDefault();

    if (!formData.templateName.trim()) {
      showError("Please enter template name");
      return;
    }

    if (!formData.body.trim()) {
      showError("Please enter template message");
      return;
    }

    const template = {
      ...formData,
      id: editingId || Date.now(),
      templateId:
        editingId
          ? templates.find((item) => item.id === editingId)?.templateId ||
            `TPL-${Date.now()}`
          : `TPL-${Date.now()}`,
      createdAt:
        editingId
          ? templates.find((item) => item.id === editingId)?.createdAt ||
            new Date().toISOString()
          : new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    let updatedTemplates;

    if (editingId) {
      updatedTemplates = templates.map((item) =>
        item.id === editingId ? template : item
      );
    } else {
      updatedTemplates = [template, ...templates];
    }

    const saved = saveTemplates(updatedTemplates);

    if (saved) {
      setTemplates(updatedTemplates);
      setShowModal(false);
      setEditingId(null);
      setFormData(emptyTemplate);

      showSuccess(
        editingId
          ? "Template updated successfully"
          : "Template created successfully"
      );
    } else {
      showError("Unable to save template");
    }
  };

  // Delete template
  const handleDelete = async (id) => {
    const template = templates.find((item) => item.id === id);
    const confirmed = await confirmDelete(`Are you sure you want to delete ${template?.templateName || "this template"}?`);
    if (!confirmed) return;
    const updatedTemplates = templates.filter(
      (item) => item.id !== id
    );

    if (saveTemplates(updatedTemplates)) {
      setTemplates(updatedTemplates);
      showSuccess("Template deleted successfully");
    } else {
      showError("Unable to delete template");
    }
  };

  // Search and filter
  const filteredTemplates = useMemo(() => {
    return templates.filter((template) => {
      const name = (
        template.templateName ||
        template.name ||
        ""
      ).toLowerCase();

      const matchesSearch = name.includes(search.toLowerCase());

      const matchesCategory =
        categoryFilter === "All" ||
        template.category === categoryFilter;

      return matchesSearch && matchesCategory;
    });
  }, [templates, search, categoryFilter]);

  return (
    <WhatsAppLayout>
      <div className="space-y-6">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">
              WhatsApp Templates
            </h1>

            <p className="text-sm text-gray-500 mt-1">
              Create and manage your WhatsApp message templates.
            </p>
          </div>

          <button
            onClick={handleCreate}
            className="global-btn flex items-center justify-center gap-2"
          >
            <Plus size={18} />
            Create Template
          </button>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

          <div className="global-card p-5">
            <p className="text-sm text-gray-500">
              Total Templates
            </p>

            <h2 className="text-2xl font-bold mt-2">
              {templates.length}
            </h2>
          </div>

          <div className="global-card p-5">
            <p className="text-sm text-gray-500">
              Approved Templates
            </p>

            <h2 className="text-2xl font-bold mt-2">
              {
                templates.filter(
                  (item) =>
                    String(item.status).toLowerCase() === "approved"
                ).length
              }
            </h2>
          </div>

          <div className="global-card p-5">
            <p className="text-sm text-gray-500">
              Draft Templates
            </p>

            <h2 className="text-2xl font-bold mt-2">
              {
                templates.filter(
                  (item) =>
                    String(item.status).toLowerCase() === "draft"
                ).length
              }
            </h2>
          </div>

        </div>

        {/* Search and Filter */}
        <div className="global-card p-4">
          <div className="flex flex-col sm:flex-row gap-3">

            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                placeholder="Search template..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="global-input w-full pl-10"
              />
            </div>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="global-input sm:w-52"
            >
              <option value="All">All Categories</option>
              <option value="MARKETING">Marketing</option>
              <option value="UTILITY">Utility</option>
              <option value="AUTHENTICATION">Authentication</option>
            </select>
          </div>
        </div>

        {/* Templates Table */}
        <div className="global-card overflow-hidden">

          <div className="p-5 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold">
                Template List
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                {filteredTemplates.length} templates found
              </p>
            </div>

            <FileText
              size={24}
              className="text-purple-600"
            />
          </div>

          <div className="overflow-x-auto">
            <DataTable className="global-table w-full">

              <thead>
                <tr>
                  <th>Template ID</th>
                  <th>Template Name</th>
                  <th>Category</th>
                  <th>Language</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredTemplates.length > 0 ? (
                  filteredTemplates.map((template) => (
                    <tr key={template.id}>

                      <td>{template.templateId || "-"}</td>

                      <td className="font-medium">
                        {template.templateName}
                      </td>

                      <td>{template.category}</td>

                      <td>{template.language}</td>

                      <td>
                        <span
                          className={`inline-block px-3 py-1 text-xs font-medium ${
                            template.status === "Approved"
                              ? "bg-green-100 text-green-700"
                              : template.status === "Rejected"
                              ? "bg-red-100 text-red-700"
                              : "bg-gray-100 text-gray-700"
                          }`}
                        >
                          {template.status}
                        </span>
                      </td>

                      <td>
                        <div className="flex items-center gap-2">

                          <button
                            onClick={() => setPreviewTemplate(template)}
                            className="p-2 text-purple-600 hover:bg-purple-50"
                            title="Preview"
                          >
                            <Eye size={17} />
                          </button>

                          <button
                            onClick={() => handleEdit(template)}
                            className="p-2 text-blue-600 hover:bg-blue-50"
                            title="Edit"
                          >
                            <Edit size={17} />
                          </button>

                          <button
                            onClick={() => handleDelete(template.id)}
                            className="p-2 text-red-600 hover:bg-red-50"
                            title="Delete"
                          >
                            <Trash2 size={17} />
                          </button>

                        </div>
                      </td>

                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="6"
                      className="text-center py-12 text-gray-500"
                    >
                      <FileText
                        size={35}
                        className="mx-auto mb-3"
                      />

                      No templates found.

                      <p className="text-sm mt-1">
                        Create your first WhatsApp template.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>

            </DataTable>
          </div>
        </div>

        {/* Create / Edit Modal */}
        {showModal && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">

            <div className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-xl">

              <div className="p-5 border-b flex items-center justify-between">
                <h2 className="text-xl font-semibold">
                  {editingId ? "Edit Template" : "Create Template"}
                </h2>

                <button
                  onClick={() => setShowModal(false)}
                  className="p-2 hover:bg-gray-100"
                >
                  <X size={20} />
                </button>
              </div>

              <RHFForm onSubmit={handleSave} className="p-5 space-y-4">

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Template Name *
                  </label>

                  <input
                    type="text"
                    name="templateName"
                    value={formData.templateName}
                    onChange={handleChange}
                    placeholder="Example: Festival Offer"
                    className="global-input w-full"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Category
                    </label>

                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      className="global-input w-full"
                    >
                      <option value="MARKETING">Marketing</option>
                      <option value="UTILITY">Utility</option>
                      <option value="AUTHENTICATION">Authentication</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Language
                    </label>

                    <select
                      name="language"
                      value={formData.language}
                      onChange={handleChange}
                      className="global-input w-full"
                    >
                      <option value="en">English</option>
                      <option value="hi">Hindi</option>
                      <option value="en_US">English (US)</option>
                      <option value="hi_IN">Hindi (India)</option>
                    </select>
                  </div>

                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Header (Optional)
                  </label>

                  <input
                    type="text"
                    name="header"
                    value={formData.header}
                    onChange={handleChange}
                    placeholder="Enter header"
                    className="global-input w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Message Body *
                  </label>

                  <textarea
                    name="body"
                    value={formData.body}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Hello {{1}}, welcome to our business..."
                    className="global-input w-full resize-y"
                    required
                  />

                  <p className="text-xs text-gray-500 mt-2">
                    Use placeholders such as {"{{1}}"}, {"{{2}}"} for dynamic values.
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Footer (Optional)
                  </label>

                  <input
                    type="text"
                    name="footer"
                    value={formData.footer}
                    onChange={handleChange}
                    placeholder="Enter footer"
                    className="global-input w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Buttons (Optional)
                  </label>

                  <input
                    type="text"
                    name="buttons"
                    value={formData.buttons}
                    onChange={handleChange}
                    placeholder="Example: Visit Website"
                    className="global-input w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Template Status
                  </label>

                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className="global-input w-full"
                  >
                    <option value="Draft">Draft</option>
                    <option value="Pending">Pending Approval</option>
                    <option value="Approved">Approved</option>
                    <option value="Rejected">Rejected</option>
                  </select>

                  <p className="text-xs text-orange-600 mt-2">
                    Selecting Approved here is only a local demo status.
                    Actual approval must come from Meta WhatsApp Manager.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row justify-end gap-3 pt-3">

                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="global-btn"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="global-btn flex items-center justify-center gap-2"
                  >
                    <Save size={17} />
                    {editingId ? "Update Template" : "Save Template"}
                  </button>

                </div>

              </RHFForm>
            </div>
          </div>
        )}

        {/* Preview Modal */}
        {previewTemplate && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">

            <div className="bg-white w-full max-w-md shadow-xl">

              <div className="p-4 border-b flex items-center justify-between">
                <h2 className="font-semibold">
                  Template Preview
                </h2>

                <button
                  onClick={() => setPreviewTemplate(null)}
                  className="p-2 hover:bg-gray-100"
                >
                  <X size={19} />
                </button>
              </div>

              <div className="p-5 bg-gray-50">

                <div className="bg-white border border-gray-200 p-4 space-y-3">

                  {previewTemplate.header && (
                    <h3 className="font-semibold">
                      {previewTemplate.header}
                    </h3>
                  )}

                  <p className="text-sm whitespace-pre-wrap">
                    {previewTemplate.body}
                  </p>

                  {previewTemplate.footer && (
                    <p className="text-xs text-gray-500 border-t pt-2">
                      {previewTemplate.footer}
                    </p>
                  )}

                  {previewTemplate.buttons && (
                    <div className="text-center text-sm text-blue-600 border-t pt-3">
                      {previewTemplate.buttons}
                    </div>
                  )}

                </div>

              </div>

              <div className="p-4 flex justify-end">
                <button
                  onClick={() => setPreviewTemplate(null)}
                  className="global-btn"
                >
                  Close
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </WhatsAppLayout>
  );
}
