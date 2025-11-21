import axios from "axios";
import Sidebar from "../../components/Sidebar";
import { StatCards } from "./components/StatCards";
import { useEffect, useState } from "react";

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
      </div>
    </div>
  );
}

export default Home;
