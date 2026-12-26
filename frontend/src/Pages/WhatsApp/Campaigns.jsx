import DataTable from "../../components/common/DataTable.jsx";
import { confirmDelete } from "../../components/ConfirmDeleteModal/ConfirmDeleteModal.jsx";

import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Plus,
  Search,
  Eye,
  Trash2,
  Megaphone,
  Filter,
  RefreshCw,
} from "lucide-react";

import WhatsAppLayout from "./components/WhatsAppLayout";
import {
  getCampaigns,
  saveCampaigns,
} from "./whatsappStorage";

import {
  showSuccess,
  showError,
} from "../../components/Toast";

// Date format
const formatDate = (date) => {
  if (!date) return "-";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "-";

  return parsedDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

// Status color
const getStatusClass = (status) => {
  switch (String(status).toLowerCase()) {
    case "completed":
      return "bg-green-100 text-green-700";

    case "scheduled":
      return "bg-blue-100 text-blue-700";

    case "running":
      return "bg-purple-100 text-purple-700";

    case "failed":
      return "bg-red-100 text-red-700";

    default:
      return "bg-gray-100 text-gray-700";
  }
};

export default function Campaigns() {
  const navigate = useNavigate();

  const [campaigns, setCampaigns] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 8;

  // Load campaigns
  const loadCampaigns = () => {
    setCampaigns(getCampaigns());
  };

  useEffect(() => {
    loadCampaigns();
  }, []);

  // Filter campaigns
  const filteredCampaigns = useMemo(() => {
    return campaigns.filter((campaign) => {
      const campaignName =
        campaign.campaignName || campaign.name || "";

      const campaignId = campaign.campaignId || "";

      const templateName = campaign.templateName || "";

      const matchesSearch =
        campaignName.toLowerCase().includes(search.toLowerCase()) ||
        campaignId.toLowerCase().includes(search.toLowerCase()) ||
        templateName.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" ||
        String(campaign.status || "Draft").toLowerCase() ===
          statusFilter.toLowerCase();

      return matchesSearch && matchesStatus;
    });
  }, [campaigns, search, statusFilter]);

  // Pagination
  const totalPages = Math.ceil(
    filteredCampaigns.length / itemsPerPage
  );

  const paginatedCampaigns = filteredCampaigns.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Delete campaign
  const handleDelete = async (campaign) => {
    const confirmed = await confirmDelete(`Are you sure you want to delete ${campaign.campaignName || campaign.name || "this campaign"}?`);
    if (!confirmed) return;

    const updatedCampaigns = campaigns.filter(
      (item) =>
        item.id !== campaign.id &&
        item.campaignId !== campaign.campaignId
    );

    const success = saveCampaigns(updatedCampaigns);

    if (success) {
      setCampaigns(updatedCampaigns);
      showSuccess("Campaign deleted successfully");
    } else {
      showError("Unable to delete campaign");
    }
  };

  // View campaign
  const handleView = (campaign) => {
    navigate("/whatsapp/campaigns", {
      state: { campaign },
    });
  };

  return (
    <WhatsAppLayout>
      <div className="space-y-6">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">
              All Campaigns
            </h1>

            <p className="text-sm text-gray-500 mt-1">
              Manage and monitor your WhatsApp campaigns.
            </p>
          </div>

          <button
            onClick={() => navigate("/whatsapp/create")}
            className="global-btn flex items-center justify-center gap-2"
          >
            <Plus size={18} />
            Create Campaign
          </button>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="global-card p-5">
            <p className="text-sm text-gray-500">
              Total Campaigns
            </p>

            <h2 className="text-2xl font-bold mt-2">
              {campaigns.length}
            </h2>
          </div>

          <div className="global-card p-5">
            <p className="text-sm text-gray-500">
              Scheduled Campaigns
            </p>

            <h2 className="text-2xl font-bold mt-2">
              {
                campaigns.filter(
                  (item) =>
                    String(item.status).toLowerCase() === "scheduled"
                ).length
              }
            </h2>
          </div>

          <div className="global-card p-5">
            <p className="text-sm text-gray-500">
              Completed Campaigns
            </p>

            <h2 className="text-2xl font-bold mt-2">
              {
                campaigns.filter(
                  (item) =>
                    String(item.status).toLowerCase() === "completed"
                ).length
              }
            </h2>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="global-card p-4">
          <div className="flex flex-col md:flex-row gap-3">

            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                placeholder="Search campaign name, ID or template..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
                className="global-input w-full pl-10"
              />
            </div>

            <div className="flex items-center gap-2">
              <Filter size={18} className="text-gray-500" />

              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="global-input min-w-[150px]"
              >
                <option value="All">All Status</option>
                <option value="Draft">Draft</option>
                <option value="Scheduled">Scheduled</option>
                <option value="Running">Running</option>
                <option value="Completed">Completed</option>
                <option value="Failed">Failed</option>
              </select>
            </div>

            <button
              onClick={loadCampaigns}
              className="global-btn flex items-center justify-center gap-2"
              title="Refresh"
            >
              <RefreshCw size={17} />
              Refresh
            </button>
          </div>
        </div>

        {/* Campaign Table */}
        <div className="global-card overflow-hidden">

          <div className="p-5 flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-lg">
                Campaign List
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                {filteredCampaigns.length} campaigns found
              </p>
            </div>

            <Megaphone
              size={24}
              className="text-purple-600"
            />
          </div>

          <div className="overflow-x-auto">
            <DataTable className="global-table w-full">

              <thead>
                <tr>
                  <th>Campaign ID</th>
                  <th>Campaign Name</th>
                  <th>Template</th>
                  <th>Recipients</th>
                  <th>Created Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {paginatedCampaigns.length > 0 ? (
                  paginatedCampaigns.map((campaign, index) => (
                    <tr
                      key={
                        campaign.id ||
                        campaign.campaignId ||
                        index
                      }
                    >
                      <td className="font-medium">
                        {campaign.campaignId || "-"}
                      </td>

                      <td>
                        {campaign.campaignName ||
                          campaign.name ||
                          "-"}
                      </td>

                      <td>
                        {campaign.templateName || "-"}
                      </td>

                      <td>
                        {campaign.totalRecipients ??
                          campaign.recipients?.length ??
                          0}
                      </td>

                      <td>
                        {formatDate(
                          campaign.createdAt ||
                          campaign.createdDate ||
                          campaign.date
                        )}
                      </td>

                      <td>
                        <span
                          className={`inline-block px-3 py-1 text-xs font-medium ${getStatusClass(
                            campaign.status || "Draft"
                          )}`}
                        >
                          {campaign.status || "Draft"}
                        </span>
                      </td>

                      <td>
                        <div className="flex items-center gap-2">

                          <button
                            onClick={() => handleView(campaign)}
                            className="p-2 text-blue-600 hover:bg-blue-50"
                            title="View"
                          >
                            <Eye size={17} />
                          </button>

                          <button
                            onClick={() => handleDelete(campaign)}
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
                      colSpan="7"
                      className="text-center py-12 text-gray-500"
                    >
                      <Megaphone
                        size={36}
                        className="mx-auto mb-3"
                      />

                      No campaigns found.

                      <p className="text-sm mt-1">
                        Create your first WhatsApp campaign.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>

            </DataTable>
          </div>

          {/* Pagination */}
          {filteredCampaigns.length > 0 && (
            <div className="p-4 border-t flex flex-col sm:flex-row justify-between items-center gap-3">

              <p className="text-sm text-gray-500">
                Showing{" "}
                {(currentPage - 1) * itemsPerPage + 1}
                {" - "}
                {Math.min(
                  currentPage * itemsPerPage,
                  filteredCampaigns.length
                )}
                {" of "}
                {filteredCampaigns.length}
              </p>

              <div className="flex gap-2">
                <button
                  disabled={currentPage === 1}
                  onClick={() =>
                    setCurrentPage((page) => page - 1)
                  }
                  className="global-btn"
                >
                  Previous
                </button>

                <span className="px-3 py-2 text-sm">
                  {currentPage} / {totalPages}
                </span>

                <button
                  disabled={currentPage >= totalPages}
                  onClick={() =>
                    setCurrentPage((page) => page + 1)
                  }
                  className="global-btn"
                >
                  Next
                </button>
              </div>

            </div>
          )}

        </div>
      </div>
    </WhatsAppLayout>
  );
}
