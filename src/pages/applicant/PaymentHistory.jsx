
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaCreditCard,
  FaCheckCircle,
  FaClock,
  FaTimesCircle,
  FaSearch,
  FaInfoCircle,
  FaReceipt,
} from "react-icons/fa";

// Demonstration payment records
const samplePayments = [
  {
    id: "PAY-2026-001",
    applicationId: "APP-2026-001",
    position: "Assistant Professor",
    department: "Department of CSE",
    amount: 0,
    status: "Not Required",
    method: "N/A",
    transactionId: null,
    date: null,
    instructions:
      "No application fee is required for this recruitment circular.",
  },
  {
    id: "PAY-2026-002",
    applicationId: "APP-2026-002",
    position: "Lecturer",
    department: "Department of Mathematics",
    amount: 500,
    status: "Paid",
    method: "Online Payment (Demo)",
    transactionId: "TXN-DEMO-2026002",
    date: "05 Nov 2026",
    instructions:
      "Your application fee has been successfully paid in this demonstration.",
  },
  {
    id: "PAY-2026-003",
    applicationId: "APP-2026-004",
    position: "Administrative Officer",
    department: "Administrative Office",
    amount: 300,
    status: "Pending",
    method: "Not Available",
    transactionId: null,
    date: null,
    instructions:
      "The payment procedure is not connected yet. Please follow the official payment instructions of the relevant recruitment circular.",
  },
];

const PaymentHistory = () => {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const getStatusStyle = (status) => {
    const styles = {
      Paid: "bg-green-100 text-green-700",
      Pending: "bg-amber-100 text-amber-700",
      Failed: "bg-red-100 text-red-700",
      "Not Required": "bg-slate-100 text-slate-700",
    };

    return styles[status] || "bg-slate-100 text-slate-700";
  };

  const getStatusIcon = (status) => {
    if (status === "Paid") return <FaCheckCircle />;
    if (status === "Pending") return <FaClock />;
    if (status === "Failed") return <FaTimesCircle />;
    return <FaInfoCircle />;
  };

  const filteredPayments = samplePayments.filter((payment) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      payment.applicationId.toLowerCase().includes(searchText) ||
      payment.position.toLowerCase().includes(searchText) ||
      payment.transactionId?.toLowerCase().includes(searchText);

    const matchesStatus =
      statusFilter === "All" || payment.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const totalPaid = samplePayments
    .filter((payment) => payment.status === "Paid")
    .reduce((total, payment) => total + payment.amount, 0);

  const paidCount = samplePayments.filter(
    (payment) => payment.status === "Paid"
  ).length;

  const pendingCount = samplePayments.filter(
    (payment) => payment.status === "Pending"
  ).length;

  return (
    <div className="min-h-screen bg-slate-50 p-5 sm:p-8">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-7">
          <p className="text-sm font-medium text-blue-700">
            Applicant Dashboard
          </p>

          <h1 className="mt-2 text-2xl font-bold text-slate-800 sm:text-3xl">
            Application Fee & Payment History
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
            View application fees, payment statuses and transaction
            information for your recruitment applications.
          </p>
        </div>

        {/* Summary Cards */}
        <section className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">Total Paid</p>
              <FaCreditCard className="text-xl text-blue-600" />
            </div>
            <h2 className="mt-3 text-3xl font-bold text-slate-800">
              ৳ {totalPaid}
            </h2>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">Successful Payments</p>
              <FaCheckCircle className="text-xl text-green-600" />
            </div>
            <h2 className="mt-3 text-3xl font-bold text-slate-800">
              {paidCount}
            </h2>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">Pending Payments</p>
              <FaClock className="text-xl text-amber-600" />
            </div>
            <h2 className="mt-3 text-3xl font-bold text-slate-800">
              {pendingCount}
            </h2>
          </div>

        </section>

        {/* Payment History */}
        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

          <div className="border-b border-slate-100 p-5 sm:p-6">
            <h2 className="font-bold text-slate-800">
              Payment Records
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Application-wise fee and transaction details
            </p>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">

              {/* Search */}
              <div className="relative">
                <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search application or transaction..."
                  className="w-full rounded-lg border border-slate-300 py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* Status Filter */}
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-600"
              >
                <option value="All">All Payment Statuses</option>
                <option value="Paid">Paid</option>
                <option value="Pending">Pending</option>
                <option value="Failed">Failed</option>
                <option value="Not Required">Not Required</option>
              </select>

            </div>
          </div>

          {/* Table */}
          {filteredPayments.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-237.5 text-left text-sm">

                <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="px-5 py-4">Application</th>
                    <th className="px-5 py-4">Position</th>
                    <th className="px-5 py-4">Fee</th>
                    <th className="px-5 py-4">Payment Date</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4">Transaction ID</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {filteredPayments.map((payment) => (
                    <tr
                      key={payment.id}
                      className="transition hover:bg-slate-50"
                    >
                      <td className="whitespace-nowrap px-5 py-4">
                        <Link
                          to={`/applicant/my-applications/${payment.applicationId}`}
                          className="font-semibold text-blue-700 hover:underline"
                        >
                          {payment.applicationId}
                        </Link>
                      </td>

                      <td className="px-5 py-4">
                        <p className="font-medium text-slate-700">
                          {payment.position}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {payment.department}
                        </p>
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 font-semibold text-slate-700">
                        ৳ {payment.amount}
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-slate-500">
                        {payment.date || "N/A"}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold ${getStatusStyle(payment.status)}`}
                        >
                          {getStatusIcon(payment.status)}
                          {payment.status}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-xs text-slate-500">
                        {payment.transactionId || "N/A"}
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          ) : (
            <div className="px-5 py-14 text-center">
              <FaReceipt className="mx-auto text-4xl text-slate-300" />

              <h3 className="mt-4 font-semibold text-slate-700">
                No Payment Records Found
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                No records match your search or selected status.
              </p>

              <button
                onClick={() => {
                  setSearch("");
                  setStatusFilter("All");
                }}
                className="mt-4 text-sm font-semibold text-blue-700 hover:underline"
              >
                Clear Filters
              </button>
            </div>
          )}
        </section>

        {/* Payment Instructions */}
        <section className="mt-6 rounded-xl border border-blue-100 bg-blue-50 p-5 sm:p-6">
          <div className="flex items-center gap-2 text-blue-800">
            <FaInfoCircle />
            <h2 className="font-bold">Payment Instructions</h2>
          </div>

          <div className="mt-3 space-y-2 text-sm leading-6 text-blue-800">
            <p>
              1. Check the application fee and payment instructions in the
              relevant recruitment circular.
            </p>
            <p>
              2. Follow only the officially supported payment procedure.
            </p>
            <p>
              3. Keep your transaction reference for future verification.
            </p>
            <p>
              4. If a circular does not require an application fee, its
              payment status will be displayed as Not Required.
            </p>
          </div>
        </section>

        {/* Demo Notice */}
        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs leading-5 text-slate-500">
            Demonstration data only. Actual payment records, transaction
            verification and supported payment procedures will be connected
            through the backend. No real payment is processed on this page.
          </p>
        </div>

      </div>
    </div>
  );
};

export default PaymentHistory;
