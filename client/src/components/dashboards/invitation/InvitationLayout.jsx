import React, { useState, useEffect } from "react";
import { invitationService } from "../services/invitationService";
import { SendInviteModal } from "../components/dashboard/SendInviteModal";
import { InvitationsList } from "../components/dashboard/InvitationsList";
import { InvitationStats } from "../components/dashboard/InvitationStats";

export const InvitationLayout = () => {
  const [invitations, setInvitations] = useState([]);
  const [stats, setStats] = useState({ total: 0, pending: 0, completed: 0 });
  const [loading, setLoading] = useState(true);
  const [showInviteModal, setShowInviteModal] = useState(false);

  // Fetch data on mount
  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      // Fetch invitations
      const invitationsResponse = await invitationService.getMyInvitations();
      setInvitations(invitationsResponse.data);

      // Fetch stats
      const statsResponse = await invitationService.getStats();
      setStats({
        total: statsResponse.data.total,
        pending: statsResponse.data.pending + statsResponse.data.writing,
        completed: statsResponse.data.completed,
      });
    } catch (error) {
      console.error("Failed to fetch dashboard data", error);
    } finally {
      setLoading(false);
    }
  };

  const handleInviteSent = () => {
    fetchDashboardData(); // Refresh data
    setShowInviteModal(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-sm text-gray-600 mt-1">
                Welcome back! Here's what's happening with your recommendations.
              </p>
            </div>
            <button
              onClick={() => setShowInviteModal(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
              <span>Send Invitation</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <InvitationStats stats={stats} loading={loading} />

        {/* Invitations List */}
        <div className="mt-8">
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">
                Your Invitations
              </h2>
            </div>
            <InvitationsList
              invitations={invitations}
              loading={loading}
              onRefresh={fetchDashboardData}
            />
          </div>
        </div>
      </main>

      {/* Send Invite Modal */}
      <SendInviteModal
        isOpen={showInviteModal}
        onClose={() => setShowInviteModal(false)}
        onSuccess={handleInviteSent}
      />
    </div>
  );
};
