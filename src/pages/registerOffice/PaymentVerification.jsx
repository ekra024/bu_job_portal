
import { useMemo, useState } from "react";
import {
  FaSearch,
  FaCheckCircle,
  FaTimesCircle,
  FaClock,
  FaMoneyBillWave,
  FaEye,
  FaFilter,
} from "react-icons/fa";

const initialPayments = [
  {
    id: "PAY-1001",
    applicationId: "APP-2026-001",
    applicantName: "Rahim Ahmed",
    circular: "Lecturer - CSE",
    department: "Computer Science and Engineering",
    amount: 1000,
    transactionId: "TXN-A123456",
    paymentMethod: "Mobile Banking",
    paymentDate: "2026-12-05",
    reference: "REF-001",
    status: "Pending",
  },
  {
    id: "PAY-1002",
    applicationId: "APP-2026-002",
    applicantName: "Nusrat Jahan",
    circular: "Administrative Officer",
    department: "Administration",
    amount: 800,
    transactionId: "TXN-B234567",
    paymentMethod: "Mobile Banking",
    paymentDate: "2026-12-06",
    reference: "REF-002",
    status: "Verified",
  },
  {
    id: "PAY-1003",
    applicationId: "APP-2026-003",
    applicantName: "Sabbir Hossain",
    circular: "Lecturer - CSE",
    department: "Computer Science and Engineering",
    amount: 1000,
    transactionId: "TXN-C345678",
    paymentMethod: "Bank Payment",
    paymentDate: "2026-12-07",
    reference: "REF-003",
    status: "Rejected",
    rejectionReason: "Transaction information could not be verified.",
  },
  {
    id: "PAY-1004",
    applicationId: "APP-2026-004",
    applicantName: "Fatema Akter",
    circular: "Office Assistant",
    department: "Registrar Office",
    amount: 500,
    transactionId: "TXN-D456789",
    paymentMethod: "Mobile Banking",
    paymentDate: "2026-12-08",
    reference: "REF-004",
    status: "Pending",
  },
];

const PaymentVerification = () => {
  const [payments, setPayments] = useState(initialPayments);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [rejectionReason, setRejectionReason] = useState("");

  const filteredPayments = useMemo(() => {
    return payments.filter((payment) => {
      const searchMatch = [
        payment.id,
        payment.applicationId,
        payment.applicantName,
        payment.transactionId,
        payment.circular,
      ]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase());

      const statusMatch =
        statusFilter === "All" || payment.status === statusFilter;

      return searchMatch && statusMatch;
    });
  }, [payments, search, statusFilter]);

  const pendingCount = payments.filter(
    (payment) => payment.status === "Pending"
  ).length;

  const verifiedCount = payments.filter(
    (payment) => payment.status === "Verified"
  ).length;

  const rejectedCount = payments.filter(
    (payment) => payment.status === "Rejected"
  ).length;

  const verifiedAmount = payments
    .filter((payment) => payment.status === "Verified")
    .reduce((total, payment) => total + payment.amount, 0);

  const updatePaymentStatus = (paymentId, status, reason = "") => {
    setPayments((previous) =>
      previous.map((payment) =>
        payment.id === paymentId
          ? {
              ...payment,
              status,
              rejectionReason: reason,
            }
          : payment
      )
    );

    setSelectedPayment(null);
    setRejectionReason("");
  };

  const getStatusStyle = (status) => {
    if (status === "Verified") {
      return "bg-green-100 text-green-700";
    }

    if (status === "Rejected") {
      return "bg-red-100 text-red-700";
    }

    return "bg-yellow-100 text-yellow-700";
  };

  const handleReject = () => {
    if (!rejectionReason.trim()) return;

    updatePaymentStatus(
      selectedPayment.id,
      "Rejected",
      rejectionReason.trim()
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Payment Verification
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Review and verify recruitment application fee payments.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Pending Payments</p>
              <h2 className="mt-2 text-2xl font-bold text-yellow-600">
                {pendingCount}
              </h2>
            </div>
            <FaClock className="text-2xl text-yellow-500" />
          </div>
        </div>

        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Verified Payments</p>
              <h2 className="mt-2 text-2xl font-bold text-green-600">
                {verifiedCount}
              </h2>
            </div>
            <FaCheckCircle className="text-2xl text-green-500" />
          </div>
        </div>

        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Rejected Payments</p>
              <h2 className="mt-2 text-2xl font-bold text-red-600">
                {rejectedCount}
              </h2>
            </div>
            <FaTimesCircle className="text-2xl text-red-500" />
          </div>
        </div>

        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Verified Amount</p>
              <h2 className="mt-2 text-2xl font-bold text-blue-600">
                ৳{verifiedAmount.toLocaleString("en-BD")}
              </h2>
            </div>
            <FaMoneyBillWave className="text-2xl text-blue-500" />
          </div>
        </div>
      </div>

      {/* Payment Table */}
      <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b p-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              Payment Records
            </h2>
            <p className="text-sm text-gray-500">
              Review applicant payment information.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search payment..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-lg border py-2 pl-9 pr-3 text-sm outline-none focus:border-blue-500 sm:w-60"
              />
            </div>

            <div className="relative">
              <FaFilter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full appearance-none rounded-lg border py-2 pl-9 pr-8 text-sm outline-none focus:border-blue-500 sm:w-44"
              >
                <option value="All">All Status</option>
                <option value="Pending">Pending</option>
                <option value="Verified">Verified</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-262.5 text-left text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-5 py-4 font-semibold">Payment ID</th>
                <th className="px-5 py-4 font-semibold">Applicant</th>
                <th className="px-5 py-4 font-semibold">Application</th>
                <th className="px-5 py-4 font-semibold">Amount</th>
                <th className="px-5 py-4 font-semibold">Transaction ID</th>
                <th className="px-5 py-4 font-semibold">Payment Date</th>
                <th className="px-5 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 text-center font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y">
              {filteredPayments.map((payment) => (
                <tr key={payment.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4 font-medium text-blue-700">
                    {payment.id}
                  </td>
                  <td className="px-5 py-4">
                    <p className="font-medium text-gray-800">
                      {payment.applicantName}
                    </p>
                    <p className="text-xs text-gray-500">
                      {payment.department}
                    </p>
                  </td>
                  <td className="px-5 py-4">{payment.applicationId}</td>
                  <td className="px-5 py-4 font-semibold">
                    ৳{payment.amount.toLocaleString("en-BD")}
                  </td>
                  <td className="px-5 py-4">{payment.transactionId}</td>
                  <td className="px-5 py-4">{payment.paymentDate}</td>
                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                        payment.status
                      )}`}
                    >
                      {payment.status}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => setSelectedPayment(payment)}
                        className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                        title="View Details"
                      >
                        <FaEye />
                      </button>

                      {payment.status === "Pending" && (
                        <>
                          <button
                            onClick={() =>
                              updatePaymentStatus(payment.id, "Verified")
                            }
                            className="rounded-lg bg-green-50 p-2 text-green-600 hover:bg-green-100"
                            title="Verify Payment"
                          >
                            <FaCheckCircle />
                          </button>

                          <button
                            onClick={() => {
                              setRejectionReason("");
                              setSelectedPayment({
                                ...payment,
                                action: "reject",
                              });
                            }}
                            className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
                            title="Reject Payment"
                          >
                            <FaTimesCircle />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}

              {filteredPayments.length === 0 && (
                <tr>
                  <td
                    colSpan="8"
                    className="px-5 py-10 text-center text-gray-500"
                  >
                    No payment records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Details / Rejection Modal */}
      {selectedPayment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-auto max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white shadow-xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-white px-6 py-4">
              <h2 className="text-lg font-bold text-gray-800">
                {selectedPayment.action === "reject"
                  ? "Reject Payment"
                  : "Payment Details"}
              </h2>
              <button
                onClick={() => setSelectedPayment(null)}
                className="text-xl text-gray-500 hover:text-gray-800"
              >
                &times;
              </button>
            </div>

            <div className="space-y-4 p-6">
              {[
                ["Payment ID", selectedPayment.id],
                ["Application ID", selectedPayment.applicationId],
                ["Applicant", selectedPayment.applicantName],
                ["Circular", selectedPayment.circular],
                ["Department", selectedPayment.department],
                ["Amount", `৳${selectedPayment.amount}`],
                ["Transaction ID", selectedPayment.transactionId],
                ["Payment Method", selectedPayment.paymentMethod],
                ["Payment Date", selectedPayment.paymentDate],
                ["Reference", selectedPayment.reference],
                ["Current Status", selectedPayment.status],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex flex-col gap-1 border-b pb-3 sm:flex-row sm:justify-between"
                >
                  <span className="text-sm text-gray-500">{label}</span>
                  <span className="break-all text-sm font-medium text-gray-800 sm:text-right">
                    {value}
                  </span>
                </div>
              ))}

              {selectedPayment.rejectionReason &&
                selectedPayment.action !== "reject" && (
                  <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
                    <strong>Rejection Reason:</strong>{" "}
                    {selectedPayment.rejectionReason}
                  </div>
                )}

              {selectedPayment.action === "reject" && (
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Rejection Reason *
                  </label>
                  <textarea
                    rows="3"
                    value={rejectionReason}
                    onChange={(e) => setRejectionReason(e.target.value)}
                    placeholder="Explain why this payment is rejected..."
                    className="w-full rounded-lg border p-3 text-sm outline-none focus:border-red-500"
                  />
                </div>
              )}
            </div>

            <div className="sticky bottom-0 flex flex-col-reverse gap-3 border-t bg-white p-5 sm:flex-row sm:justify-end">
              <button
                onClick={() => setSelectedPayment(null)}
                className="rounded-lg border px-5 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50"
              >
                Close
              </button>

              {selectedPayment.action === "reject" && (
                <button
                  onClick={handleReject}
                  disabled={!rejectionReason.trim()}
                  className="rounded-lg bg-red-600 px-5 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Confirm Rejection
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PaymentVerification;
