import { MdCurrencyExchange } from "react-icons/md";
import Chart from "react-apexcharts";
import { Link } from "react-router-dom";

function SellerDashboard() {
  const state = {
    series: [
      {
        name: "Orders",
        data: [23, 34, 45, 56, 76, 34, 23, 76, 87, 78, 34, 45],
      },
      {
        name: "Revenue",
        data: [67, 39, 45, 56, 90, 56, 23, 56, 87, 78, 67, 78],
      },
      {
        name: "Sells",
        data: [34, 39, 56, 56, 80, 67, 23, 56, 98, 78, 45, 56],
      },
    ],
    options: {
      color: ["#181ee8", "#181ee8"],
      plotOptions: {
        radius: 30,
      },
      chart: {
        background: "transparent",
        foreColor: "#d0d2d6",
        toolbar: false,
      },
      dataLabels: {
        enabled: false,
      },
      strock: {
        show: true,
        curve: ["smooth", "straight", "stepline"],
        lineCap: "butt",
        colors: "#f0f0f0",
        width: 0.5,
        dashArray: 0,
      },
      xaxis: {
        categories: [
          "Jan",
          "Feb",
          "Mar",
          "Apl",
          "May",
          "Jun",
          "Jul",
          "Aug",
          "Sep",
          "Oct",
          "Nov",
          "Dec",
        ],
      },
      legend: {
        position: "top",
      },

      responsive: [
        {
          breakpoint: 565,
          options: {
            chart: {
              height: 550,
              with: "100%",
            },
            plotOptions: {
              bar: {
                horizontal: true,
                borderRadius: 4,
                barHeight: "60%",
              },
            },
            legend: {
              position: "bottom",
              horizontalAlign: "center",
              fontSize: "12px",
            },
            xaxis: {
              labels: { style: { fontSize: "10px" } },
            },
            yaxis: {
              labels: { style: { fontSize: "10px" } },
            },
            dataLabels: { enabled: false },
          },
        },
      ],
    },
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1  md:grid-cols-2  lg:grid-cols-4 gap-3">
        <div className="round-sm bg-[#d1ded5] flex justify-between items-center py-3 px-2">
          <div className="flex flex-col gap-1 justify-center">
            <span className="text-smblack font-bold text-xl">$300</span>
            <span className=" text-gray-800 font-bold">Total Sales</span>
          </div>
          <div className="h-11 w-11 rounded-full flex justify-center items-center bg-red-600">
            <MdCurrencyExchange />
          </div>
        </div>

        <div className="round-sm bg-[#ffe6ff] flex justify-between items-center py-3 px-2">
          <div className="flex flex-col gap-1 justify-center">
            <span className="text-black font-bold text-xl">20</span>
            <span className=" text-gray-800 font-bold">Products</span>
          </div>
          <div className="h-11 w-11 rounded-full flex justify-center items-center bg-[#8c1486]">
            <MdCurrencyExchange />
          </div>
        </div>

        <div className="round-sm bg-[#e6fae8] flex justify-between items-center py-3 px-2">
          <div className="flex flex-col gap-1 justify-center">
            <span className="text-black font-bold text-xl">50</span>
            <span className=" text-gray-800 font-bold">Saller</span>
          </div>
          <div className="h-11 w-11 rounded-full flex justify-center items-center bg-[#006903]">
            <MdCurrencyExchange />
          </div>
        </div>

        <div className="round-sm bg-[#ededff] flex justify-between items-center  py-3 px-2">
          <div className="flex flex-col gap-1 justify-center">
            <span className="text-black font-bold text-xl">$20</span>
            <span className=" text-gray-800 font-bold">Orders</span>
          </div>
          <div className="h-11 w-11 rounded-full flex justify-center items-center bg-[#0512ff]">
            <MdCurrencyExchange />
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row  gap-2">
        <div className="flex-2 bg-blue-500 rounded-sm">
          <Chart
            options={state.options}
            series={state.series}
            height={300}
            type="bar"
          />
        </div>
        <div className="flex-1 flex flex-col gap-2 h-full bg-blue-500 py-2 rounded-sm  px-3">
          <div className="flex justify-between items-center">
            <h2 className="font-medium text-white ">Recent message</h2>
            <Link className="font-medium text-white" to="/view-all">
              View all
            </Link>
          </div>
          <ul className="flex flex-col gap-2  md:overflow-y-auto ">
            <li className="flex gap-2 ">
              <div className="h-4 w-4 rounded-full bg-amber-400"></div>
              <div className=" p-2 rounded-sm flex w-full flex-col gap-2 bg-slate-600">
                <div className="flex justify-between items-center">
                  <h2 className="font-extralight text-white"> Admin </h2>
                  <p className="font-extralight text-white"> 3 days ago</p>
                </div>

                <div className="p-1 rounded-md bg-slate-800">
                  <span className="text-white font-light">How are you</span>
                </div>
              </div>
            </li>

            <li className="flex gap-2 ">
              <div className="h-4 w-4 rounded-full bg-amber-400"></div>
              <div className=" p-2 rounded-sm flex w-full flex-col gap-2 bg-slate-600">
                <div className="flex justify-between items-center">
                  <h2 className="font-extralight text-white"> Admin </h2>
                  <p className="font-extralight text-white"> 3 days ago</p>
                </div>

                <div className="p-1 rounded-md bg-slate-800">
                  <span className="text-white font-light">How are you</span>
                </div>
              </div>
            </li>

            <li className="flex gap-2 ">
              <div className="h-4 w-4 rounded-full bg-amber-400"></div>
              <div className=" p-2 rounded-sm flex w-full flex-col gap-2 bg-slate-600">
                <div className="flex justify-between items-center">
                  <h2 className="font-extralight text-white"> Admin </h2>
                  <p className="font-extralight text-white"> 2 days ago</p>
                </div>

                <div className="p-1 rounded-md bg-slate-800">
                  <span className="text-white font-light">How are you</span>
                </div>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div className="p-2 bg-blue-600">
        <div className="flex justify-between items-center mb-2">
          <h2 className="font-semibold text-lg text-white">Recent Order</h2>
          <Link className="font-semibold text-sm text-white">View All</Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead className=" text-left uppercase text-white border-b border-b-slate-800 ">
              <tr>
                <th className=" px-4 py-2 font-semibold text-sm">Order ID</th>
                <th className=" px-4 py-2 font-semibold text-sm">Price</th>
                <th className=" px-4 py-2 font-semibold text-sm">
                  Payment Status
                </th>
                <th className=" px-4 py-2 font-semibold text-sm">
                  Order Status
                </th>
                <th className=" px-4 py-2 font-semibold text-sm">Active</th>
              </tr>
            </thead>
            <tbody className="text-white">
              {[1, 2, 3, 4, 5].map((n) => (
                <tr key={n}>
                  <td className=" px-4 py-2">#1001</td>
                  <td className=" px-4 py-2">₹499</td>
                  <td className=" px-4 py-2">Paid</td>
                  <td className=" px-4 py-2">Delivered</td>
                  <td className=" px-4 py-2">
                    <Link>View</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default SellerDashboard;
