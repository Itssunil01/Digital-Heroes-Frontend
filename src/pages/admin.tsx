import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { LineChart, Line, XAxis, Tooltip, ResponsiveContainer } from "recharts";

const Admin = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [data, setData] = useState<any>(null);

  // Dummy for now (replace with backend later)
  const chartData = [
    { month: "Jan", amount: 2000 },
    { month: "Feb", amount: 3500 },
    { month: "Mar", amount: 5000 },
    { month: "Apr", amount: 12400 },
  ];

  const leaderboard = [
  { name: "Rahul", amount: 12400 },
  { name: "Aman", amount: 9800 },
  { name: "Priya", amount: 8700 },
  { name: "You", amount: 6400 },
];

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/signin");
      return;
    }

    fetch(`https://digital-hero-project.onrender.com/api/user/dashboard`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((res) => setData(res))
      .catch(() => navigate("/signin"));
  }, []);

  const handleCancelSubscription = () => {
    alert("Subscription cancelled (demo)");
  };

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Glow Background */}
      <div className="absolute right-[-200px] top-[-150px] w-[500px] h-[500px] bg-green-400/20 blur-[150px] rounded-full" />

      {/* MAIN CONTAINER */}
      <div className="max-w-6xl mx-auto px-6 py-10">
        {/* HEADER */}
        <div className="flex justify-between items-center mb-10">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-full bg-[#A3FF12] flex items-center justify-center text-black font-bold text-lg">
              {user?.email?.[0]?.toUpperCase() || "U"}
            </div>

            <div>
              <h1 className="text-lg font-semibold">{user?.name}</h1>
              <p className="text-xs text-gray-400">Premium Member</p>
            </div>
          </div>
        </div>

        {/* 🔥 OVERVIEW */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white/5 border border-white/10 rounded-xl p-6 text-center backdrop-blur-lg hover:border-green-400 transition">
            <p className="text-gray-400 text-sm">Total Donations</p>
            <h3 className="text-2xl font-bold mt-2">
              {/* ₹{data?.donations?.amount || 0} */}
              ₹12000
            </h3>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-xl p-6 text-center backdrop-blur-lg hover:border-green-400 transition">
            <p className="text-gray-400 text-sm">Active Plan</p>
            <h3 className="text-2xl font-bold mt-2 text-[#A3FF12]">Premium</h3>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-xl p-6 text-center backdrop-blur-lg hover:border-green-400 transition">
            <p className="text-gray-400 text-sm">Impact Score</p>
            <h3 className="text-2xl font-bold mt-2 text-[#A3FF12]">85%</h3>
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-lg font-semibold mb-4">Donation Trends</h2>

          <div className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-lg">
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={chartData}>
                <XAxis dataKey="month" stroke="#888" />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="amount"
                  stroke="#A3FF12"
                  strokeWidth={3}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 🔥 MAIN GRID */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {/* MEMBERSHIP */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-lg hover:border-green-400 transition">
            <h2 className="text-lg font-semibold mb-3">Membership</h2>
            <p className="text-sm text-gray-400 mb-5">
              Manage your subscription plan.
            </p>

            <button className="w-full py-2 mb-3 rounded-full bg-[#A3FF12] text-black font-semibold">
              View Plan
            </button>

            <button
              onClick={handleCancelSubscription}
              className="w-full py-2 rounded-full border border-red-400 text-red-400 hover:bg-red-400 hover:text-black transition"
            >
              Cancel Subscription
            </button>
          </div>

          {/* CHARITY IMPACT */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-lg hover:border-green-400 transition">
            <h2 className="text-lg font-semibold mb-3">Charity Impact</h2>

            {data?.donations ? (
              <>
                <p className="text-sm text-gray-400 mb-4">
                  Your contribution to "{data.donations.charity}"
                </p>

                {/* Progress Bar */}
                <div className="w-full h-2 bg-white/10 rounded-full mb-3">
                  <div
                    className="h-full bg-[#A3FF12] rounded-full transition-all duration-700"
                    style={{ width: `${data.donations.progress}%` }}
                  />
                </div>

                <p className="text-xs text-gray-400 mb-2">
                  {data.donations.progress}% funded
                </p>

                <p className="text-sm text-[#A3FF12] font-semibold mb-5">
                  ₹{data.donations.amount.toLocaleString()} donated
                </p>

                <button className="w-full py-2 rounded-full bg-[#A3FF12] text-black font-semibold">
                  View Donations
                </button>
              </>
            ) : (
              <>
                {/* Empty State */}
                <p className="text-sm text-gray-400 mb-4">
                  You haven’t selected a charity yet.
                </p>

                <button
                  onClick={() => navigate("/charities")}
                  className="w-full py-2 rounded-full bg-[#A3FF12] text-black font-semibold"
                >
                  Choose Charity
                </button>
              </>
            )}
          </div>
          <div className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-lg hover:border-green-400 transition">
            <h2 className="text-lg font-semibold mb-3">Charity Impact</h2>
            <p className="text-sm text-gray-400 mb-4">
              Your contribution to "Ocean Rescue"
            </p>

            <div className="w-full h-2 bg-white/10 rounded-full mb-3">
              <div className="h-full bg-[#A3FF12] rounded-full w-[65%]" />
            </div>

            <p className="text-xs text-gray-400 mb-5">65% funded</p>

            <button className="w-full py-2 rounded-full bg-[#A3FF12] text-black font-semibold">
              View Donations
            </button>
          </div>
        </div>

        {/* 🔥 PAYMENT HISTORY */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Payment History</h2>

          <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden backdrop-blur-lg">
            <table className="w-full text-sm">
              <thead className="bg-white/10 text-gray-400">
                <tr>
                  <th className="p-3 text-left">Date</th>

                  <th className="p-3 text-left">Amount</th>

                  <th className="p-3 text-left">Status</th>

                  <th className="p-3 text-left">Payment ID</th>
                </tr>
              </thead>

              <tbody>
                <tr className="border-t border-white/10">
                  <td className="p-3">Apr 20</td>

                  <td className="p-3">₹999</td>

                  <td className="p-3 text-green-400">Success</td>

                  <td className="p-3">pay_123ABC</td>
                </tr>

                <tr className="border-t border-white/10">
                  <td className="p-3">Mar 20</td>

                  <td className="p-3">₹999</td>

                  <td className="p-3 text-green-400">Success</td>

                  <td className="p-3">pay_456XYZ</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-12">
  <h2 className="text-lg font-semibold mb-4">Top Donors</h2>

  <div className="bg-white/5 border border-white/10 rounded-xl p-4 backdrop-blur-lg">
    {leaderboard.map((u, i) => (
      <div
        key={i}
        className="flex justify-between items-center py-3 border-b border-white/10 last:border-none"
      >
        <div className="flex items-center gap-3">
          <span className="text-[#A3FF12] font-bold">
            #{i + 1}
          </span>

          <span className="text-sm">
            {u.name}
          </span>
        </div>

        <span className="text-sm font-semibold">
          ₹{u.amount.toLocaleString()}
        </span>
      </div>
    ))}
  </div>
</div>
      </div>
    </div>
  );
};

export default Admin;
