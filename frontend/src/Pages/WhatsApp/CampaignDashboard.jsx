import DataTable from "../../components/common/DataTable.jsx";

import { useMemo } from "react";
import {
  MessageCircle,
  Send,
  CheckCircle,
  Eye,
  XCircle,
  Megaphone,
  TrendingUp,
  CalendarDays,
} from "lucide-react";

import WhatsAppLayout from "./components/WhatsAppLayout";
import { getCampaigns } from "./whatsappStorage";

// Number formatting
const formatNumber = (number) =>
  Number(number || 0).toLocaleString("en-IN");

// Date formatting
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

// Get campaign statistics
const getCampaignStats = (campaigns) => {
  return campaigns.reduce(
    (total, campaign) => {
      const stats = campaign.stats || {};

      total.sent += Number(
        campaign.sentCount ?? stats.sent ?? campaign.sent ?? 0
      );

      total.delivered += Number(
        campaign.deliveredCount ??
        stats.delivered ??
        campaign.delivered ??
        0
      );

      total.read += Number(
        campaign.readCount ?? stats.read ?? campaign.read ?? 0
      );

      total.failed += Number(
        campaign.failedCount ?? stats.failed ?? campaign.failed ?? 0
      );

      return total;
    },
    {
      sent: 0,
      delivered: 0,
      read: 0,
      failed: 0,
    }
  );
};

// Dashboard card
function StatCard({ title, value, icon: Icon, color, description }) {
  return (
    <div className="global-card p-5 flex items-center justify-between gap-3">
      <div>
        <p className="text-sm text-gray-500">{title}</p>

        <h2 className="text-2xl font-bold mt-2">
          {formatNumber(value)}
        </h2>

        <p className="text-xs text-gray-500 mt-2">
          {description}
        </p>
      </div>

      <div
        className={`w-12 h-12 flex items-center justify-center ${color}`}
      >
        <Icon size={23} />
      </div>
    </div>
  );
}

export default function CampaignDashboard() {
  const campaigns = useMemo(() => getCampaigns(), []);

  const stats = useMemo(
    () => getCampaignStats(campaigns),
    [campaigns]
  );

  const monthlyData = useMemo(() => {
    const today = new Date();

    return Array.from({ length: 6 }, (_, index) => {
      const date = new Date(
        today.getFullYear(),
        today.getMonth() - (5 - index),
        1
      );

      const month = date.getMonth();
      const year = date.getFullYear();

      const monthCampaigns = campaigns.filter((campaign) => {
        const campaignDate = new Date(
          campaign.createdAt || campaign.createdDate || campaign.date
        );

        return (
          !Number.isNaN(campaignDate.getTime()) &&
          campaignDate.getMonth() === month &&
          campaignDate.getFullYear() === year
        );
      });

      return {
        month: date.toLocaleDateString("en-IN", {
          month: "short",
        }),
        count: monthCampaigns.length,
      };
    });
  }, [campaigns]);

  const maxCampaigns = Math.max(
    ...monthlyData.map((item) => item.count),
    1
  );

  const recentCampaigns = campaigns.slice(0, 5);

  const statCards = [
    {
      title: "Total Campaigns",
      value: campaigns.length,
      icon: Megaphone,
      color: "bg-purple-100 text-purple-700",
      description: "All created campaigns",
    },
    {
      title: "Sent Messages",
      value: stats.sent,
      icon: Send,
      color: "bg-blue-100 text-blue-700",
      description: "Messages sent",
    },
    {
      title: "Delivered Messages",
      value: stats.delivered,
      icon: CheckCircle,
      color: "bg-green-100 text-green-700",
      description: "Successfully delivered",
    },
    {
      title: "Read Messages",
      value: stats.read,
      icon: Eye,
      color: "bg-indigo-100 text-indigo-700",
      description: "Messages read",
    },
    {
      title: "Failed Messages",
      value: stats.failed,
      icon: XCircle,
      color: "bg-red-100 text-red-700",
      description: "Messages not delivered",
    },
  ];

  return (
    <WhatsAppLayout>
      <div className="space-y-6">

        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">
              WhatsApp Campaign Dashboard
            </h1>

            <p className="text-sm text-gray-500 mt-1">
              Monitor your WhatsApp campaign performance.
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-500">
            <CalendarDays size={18} />
            {new Date().toLocaleDateString("en-IN", {
              day: "2-digit",
              month: "long",
              year: "numeric",
            })}
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {statCards.map((card) => (
            <StatCard
              key={card.title}
              {...card}
            />
          ))}
        </div>

        {/* Monthly Chart */}
        <div className="global-card p-5">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp size={21} className="text-purple-600" />

            <div>
              <h2 className="font-semibold text-lg">
                Monthly Overview
              </h2>

              <p className="text-sm text-gray-500">
                Campaigns created in the last 6 months
              </p>
            </div>
          </div>

          <div className="h-64 flex items-end justify-around gap-3 border-b border-l border-gray-200 px-3">
            {monthlyData.map((item, index) => (
              <div
                key={`${item.month}-${index}`}
                className="flex flex-col items-center justify-end h-full flex-1 gap-2"
              >
                <span className="text-xs font-semibold">
                  {item.count}
                </span>

                <div
                  className="w-full max-w-12 bg-purple-600 hover:bg-purple-700 transition-all"
                  style={{
                    height: `${
                      item.count === 0
                        ? 3
                        : (item.count / maxCampaigns) * 75
                    }%`,
                    minHeight: "3px",
                  }}
                />

                <span className="text-xs text-gray-500 pb-2">
                  {item.month}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Campaigns */}
        <div className="global-card overflow-hidden">
          <div className="p-5 flex items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold text-lg">
                Recent Campaigns
              </h2>

              <p className="text-sm text-gray-500">
                Latest created campaigns
              </p>
            </div>

            <MessageCircle
              size={23}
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
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {recentCampaigns.length > 0 ? (
                  recentCampaigns.map((campaign, index) => {
                    const status = campaign.status || "Draft";

                    return (
                      <tr key={campaign.id || campaign.campaignId || index}>
                        <td>
                          {campaign.campaignId || "-"}
                        </td>

                        <td className="font-medium">
                          {campaign.campaignName ||
                            campaign.name ||
                            "-"}
                        </td>

                        <td>
                          {campaign.templateName || "-"}
                        </td>

                        <td>
                          {formatNumber(
                            campaign.totalRecipients ??
                            campaign.recipients?.length ??
                            0
                          )}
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
                            className={`inline-block px-3 py-1 text-xs font-medium ${
                              status.toLowerCase() === "completed"
                                ? "bg-green-100 text-green-700"
                                : status.toLowerCase() === "scheduled"
                                ? "bg-blue-100 text-blue-700"
                                : status.toLowerCase() === "failed"
                                ? "bg-red-100 text-red-700"
                                : status.toLowerCase() === "running"
                                ? "bg-purple-100 text-purple-700"
                                : "bg-gray-100 text-gray-700"
                            }`}
                          >
                            {status}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td
                      colSpan="6"
                      className="text-center py-10 text-gray-500"
                    >
                      <Megaphone
                        size={35}
                        className="mx-auto mb-2 text-gray-400"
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
        </div>

      </div>
    </WhatsAppLayout>
  );
}
