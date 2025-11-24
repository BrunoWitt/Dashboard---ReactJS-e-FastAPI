import axios from "axios";
import Sidebar from "../../components/Sidebar";
import { StatCards } from "./components/StatCards";
import { useEffect, useState } from "react";
import DiarySalesChart from "./components/DiarySales";
import CustomContentOfTooltip from "./components/MostCategory";

function Home() {
  const [data, setData] = useState(null);

  async function getDashInfo() {
    const response = await axios.get("http://localhost:8000/dashInfo/");
    return response.data;
  }

  useEffect(() => {
    async function load() {
      try {
        const result = await getDashInfo();
        setData(result);
      } catch (error) {
        console.error("Erro ao carregar dashboard:", error);
      }
    }

    load();
  }, []);

  if (!data) {
    return (
      <div className="flex">
        <Sidebar />
        <div className="flex-1 p-6">Carregando dashboard...</div>
      </div>
    );
  }

    return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 p-6">
        <StatCards data={data} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-xl font-semibold mb-4">Vendas diárias</h2>
            <DiarySalesChart data={data.diary_sales} />
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-xl font-semibold mb-4">Categorias mais vendidas</h2>
            <CustomContentOfTooltip data={data.most_category} />
          </div>

        </div>
      </div>
    </div>
  );
}

export default Home;
