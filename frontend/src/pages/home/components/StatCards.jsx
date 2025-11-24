import React from "react";
import Card from "./StatCard";

export const StatCards = ({ data }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
      <Card
        title="Total de vendas"
        value={data.total_vendas}
      />

      <Card
        title="Ticket Médio"
        value={data.ticket_medio}
      />

      <Card
        title="Lucro do ano"
        value={1.0}
      />
    </div>
  );
};
