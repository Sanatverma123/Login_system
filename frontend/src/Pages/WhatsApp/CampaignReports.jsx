import DataTable from "../../components/common/DataTable.jsx";

import { useEffect, useMemo, useState } from "react";
import {
  BarChart3,
  CheckCircle,
  Clock,
  Download,
  Eye,
  MessageCircle,
  Search,
  Send,
  XCircle,
} from "lucide-react";

import WhatsAppLayout from "./components/WhatsAppLayout";
import {
  getCampaigns,
  getCampaignLogs,
} from "./whatsappStorage";

const getCount = (campaign, field, statField) => {
  return Number(
    campaign?.[field] ??
    campaign?.stats?.[statField] ??
    0
  );
};

const formatDate = (date) => {
  if (!date) return "-";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "-";

  return parsedDate.toLocaleDateString("en-IN");
};

export default function CampaignReports() {
  const [campaigns, setCampaigns] = useState([]);
  const [logs, setLogs] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedCampaign, setSelectedCampaign] = useState("All");

  const loadData = () => {
    setCampaigns(getCampaigns());
    setLogs(getCampaignLogs());
  };

  useEffect(() => {
    loadData();
  }, []);

  const totals = useMemo(() => {
    return campaigns.reduce(
      (result, campaign) => {
        result.sent += getCount(campaign, "sentCount", "sent");
        result.delivered += getCount(
          campaign,
          "deliveredCount",
          "delivered"
        );
        result.read += getCount(campaign, "readCount", "read");
        result.failed += getCount(campaign, "failedCount", "failed");

        return result;
      },
      {
        sent: 0,
        delivered: 0,
        read: 0,
        failed: 0,
      }
    );
  }, [campaigns]);

  const deliveryRate = totals.sent
    ? ((totals.delivered / totals.sent) * 100).toFixed(1)
    : "0.0";

  const readRate = totals.delivered
    ? ((totals.read / totals.delivered) * 100).toFixed(1)
    : "0.0";

  const filteredCampaigns = useMemo(() => {
    return campaigns.filter((campaign) => {
      const name =
        campaign.campaignName || campaign.name || "";

      const id = campaign.campaignId || "";

      const status = campaign.status || "Draft";

      const matchesSearch =
        name.toLowerCase().includes(search.toLowerCase()) ||
        id.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" ||
        status.toLowerCase() === statusFilter.toLowerCase();

      const matchesCampaign =
        selectedCampaign === "All" ||
        id === selectedCampaign;

      return matchesSearch && matchesStatus && matchesCampaign;
    });
  }, [campaigns, search, statusFilter, selectedCampaign]);

  const filteredLogs = useMemo(() => {
    return logs.filter((log) => {
      const campaignMatch =
        selectedCampaign === "All" ||
        log.campaignId === selectedCampaign;

      const searchText = search.toLowerCase();

      const name = (
        log.recipientName ||
        log.name ||
        ""
      ).toLowerCase();

      const phone = String(log.phone || "");

      const matchesSearch =
        !searchText ||
        name.includes(searchText) ||
        phone.includes(searchText);

      return campaignMatch && matchesSearch;
    });
  }, [logs, selectedCampaign, search]);

  const downloadCSV = () => {
    const headers = [
      "Campaign ID",
      "Campaign Name",
      "Recipients",
      "Sent",
      "Delivered",
      "Read",
      "Failed",
      "Status",
      "Created Date",
    ];

    const rows = filteredCampaigns.map((campaign) => [
      campaign.campaignId || "",
      campaign.campaignName || campaign.name || "",
      campaign.totalRecipients || campaign.recipients?.length || 0,
      getCount(campaign, "sentCount", "sent"),
      getCount(campaign, "deliveredCount", "delivered"),
      getCount(campaign, "readCount", "read"),
      getCount(campaign, "failedCount", "failed"),
      campaign.status || "Draft",
      formatDate(
        campaign.createdAt ||
        campaign.createdDate ||
        campaign.date
      ),
    ]);

    const csvContent = [
      headers,
      ...rows,
    ]
      .map((row) =>
        row
          .map((value) =>
            `"${String(value).replace(/"/g, '""')}"`
          )
          .join(",")
      )
      .join("\n");

    const blob = new Blob(
      ["\uFEFF" + csvContent],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "whatsapp-campaign-reports.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const statCards = [
    {
      title: "Total Sent",
      value: totals.sent,
      icon: Send,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      title: "Delivered",
      value: totals.delivered,
      icon: CheckCircle,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      title: "Read Messages",
      value: totals.read,
      icon: Eye,
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
    {
      title: "Failed Messages",
      value: totals.failed,
      icon: XCircle,
      color: "text-red-600",
      bg: "bg-red-50",
    },
  ];

  const getStatusClass = (status) => {
    const value = String(status || "").toLowerCase();

    if (value === "completed" || value === "approved") {
      return "bg-green-100 text-green-700";
    }

    if (value === "scheduled" || value === "pending") {
      return "bg-yellow-100 text-yellow-700";
    }

    if (value === "failed" || value === "rejected") {
      return "bg-red-100 text-red-700";
    }

    if (value === "sending" || value === "running") {
      return "bg-blue-100 text-blue-700";
    }

    return "bg-gray-100 text-gray-700";
  };

  return (
    <WhatsAppLayout>
      <div className="space-y-6">

        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[var(--text-primary)]">
              Campaign Reports
            </h1>

            <p className="text-sm text-gray-500 mt-1">
              Track your WhatsApp campaign performance.
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={loadData}
              className="global-btn flex items-center gap-2"
            >
              <BarChart3 size={17} />
              Refresh
            </button>

            <button
              onClick={downloadCSV}
              className="global-btn flex items-center gap-2"
            >
              <Download size={17} />
              Export CSV
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {statCards.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="global-card p-5 flex items-center justify-between"
              >
                <div>
                  <p className="text-sm text-gray-500">
                    {item.title}
                  </p>

                  <h2 className="text-2xl font-bold mt-2 text-[var(--text-primary)]">
                    {item.value.toLocaleString("en-IN")}
                  </h2>
                </div>

                <div className={`p-3 ${item.bg}`}>
                  <Icon size={23} className={item.color} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Performance */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <div className="global-card p-5">
            <div className="flex items-center gap-2 mb-4">
              <CheckCircle size={20} className="text-green-600" />
              <h3 className="font-semibold">
                Delivery Rate
              </h3>
            </div>

            <div className="flex items-end justify-between">
              <h2 className="text-3xl font-bold">
                {deliveryRate}%
              </h2>

              <span className="text-sm text-gray-500">
                Delivered / Sent
              </span>
            </div>

            <div className="w-full h-2 bg-gray-100 mt-4">
              <div
                className="h-2 bg-green-500"
                style={{
                  width: `${Math.min(Number(deliveryRate), 100)}%`,
                }}
              />
            </div>
          </div>

          <div className="global-card p-5">
            <div className="flex items-center gap-2 mb-4">
              <Eye size={20} className="text-purple-600" />
              <h3 className="font-semibold">
                Read Rate
              </h3>
            </div>

            <div className="flex items-end justify-between">
              <h2 className="text-3xl font-bold">
                {readRate}%
              </h2>

              <span className="text-sm text-gray-500">
                Read / Delivered
              </span>
            </div>

            <div className="w-full h-2 bg-gray-100 mt-4">
              <div
                className="h-2 bg-purple-600"
                style={{
                  width: `${Math.min(Number(readRate), 100)}%`,
                }}
              />
            </div>
          </div>

        </div>

        {/* Filters */}
        <div className="global-card p-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">

            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                placeholder="Search campaign or recipient..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="global-input w-full pl-10"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="global-input w-full"
            >
              <option value="All">All Statuses</option>
              <option value="Draft">Draft</option>
              <option value="Scheduled">Scheduled</option>
              <option value="Completed">Completed</option>
              <option value="Failed">Failed</option>
              <option value="Sending">Sending</option>
            </select>

            <select
              value={selectedCampaign}
              onChange={(e) => setSelectedCampaign(e.target.value)}
              className="global-input w-full"
            >
              <option value="All">All Campaigns</option>

              {campaigns.map((campaign) => (
                <option
                  key={campaign.id || campaign.campaignId}
                  value={campaign.campaignId || ""}
                >
                  {campaign.campaignName ||
                    campaign.name ||
                    campaign.campaignId}
                </option>
              ))}
            </select>

          </div>
        </div>

        {/* Campaign Report Table */}
        <div className="global-card overflow-hidden">
          <div className="p-5 border-b border-gray-100 flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-lg">
                Campaign Performance
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                Campaign-wise message delivery details
              </p>
            </div>

            <span className="text-sm text-gray-500">
              {filteredCampaigns.length} Campaigns
            </span>
          </div>

          <div className="overflow-x-auto">
            <DataTable className="global-table w-full min-w-[950px]">
              <thead>
                <tr>
                  <th>Campaign ID</th>
                  <th>Campaign Name</th>
                  <th>Recipients</th>
                  <th>Sent</th>
                  <th>Delivered</th>
                  <th>Read</th>
                  <th>Failed</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>

              <tbody>
                {filteredCampaigns.length > 0 ? (
                  filteredCampaigns.map((campaign) => (
                    <tr key={campaign.id || campaign.campaignId}>
                      <td className="font-medium">
                        {campaign.campaignId || "-"}
                      </td>

                      <td>
                        {campaign.campaignName ||
                          campaign.name ||
                          "-"}
                      </td>

                      <td>
                        {campaign.totalRecipients ??
                          campaign.recipients?.length ??
                          0}
                      </td>

                      <td>
                        {getCount(campaign, "sentCount", "sent")}
                      </td>

                      <td className="text-green-600 font-medium">
                        {getCount(campaign, "deliveredCount", "delivered")}
                      </td>

                      <td className="text-purple-600 font-medium">
                        {getCount(campaign, "readCount", "read")}
                      </td>

                      <td className="text-red-600 font-medium">
                        {getCount(campaign, "failedCount", "failed")}
                      </td>

                      <td>
                        <span
                          className={`px-2 py-1 text-xs font-medium ${getStatusClass(campaign.status)}`}
                        >
                          {campaign.status || "Draft"}
                        </span>
                      </td>

                      <td>
                        {formatDate(
                          campaign.createdAt ||
                          campaign.createdDate ||
                          campaign.date
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="9" className="text-center py-10">
                      <MessageCircle
                        size={30}
                        className="mx-auto mb-2 text-gray-400"
                      />

                      <p className="text-gray-500">
                        No campaign reports found.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </DataTable>
          </div>
        </div>

        {/* Recipient Logs */}
        <div className="global-card overflow-hidden">
          <div className="p-5 border-b border-gray-100">
            <h3 className="font-semibold text-lg">
              Recipient Message Logs
            </h3>

            <p className="text-sm text-gray-500 mt-1">
              Individual recipient delivery information
            </p>
          </div>

          <div className="overflow-x-auto">
            <DataTable className="global-table w-full min-w-[700px]">
              <thead>
                <tr>
                  <th>Recipient</th>
                  <th>Phone Number</th>
                  <th>Campaign ID</th>
                  <th>Status</th>
                  <th>Message Date</th>
                  <th>Details</th>
                </tr>
              </thead>

              <tbody>
                {filteredLogs.length > 0 ? (
                  filteredLogs.map((log, index) => (
                    <tr key={log.id || index}>
                      <td>
                        {log.recipientName || log.name || "-"}
                      </td>

                      <td>{log.phone || "-"}</td>

                      <td>{log.campaignId || "-"}</td>

                      <td>
                        <span
                          className={`px-2 py-1 text-xs font-medium ${getStatusClass(log.status)}`}
                        >
                          {log.status || "Unknown"}
                        </span>
                      </td>

                      <td>
                        {formatDate(
                          log.timestamp ||
                          log.createdAt ||
                          log.date
                        )}
                      </td>

                      <td>
                        {log.error || log.reason || "-"}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center py-8">
                      <Clock
                        size={25}
                        className="mx-auto mb-2 text-gray-400"
                      />

                      <p className="text-gray-500">
                        No recipient logs available.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </DataTable>
          </div>
        </div>

        <p className="text-xs text-gray-500">
          Note: Reports currently use browser localStorage data.
          Actual delivery and read statuses require WhatsApp Business
          API integration and status updates.
        </p>

      </div>
    </WhatsAppLayout>
  );
}
