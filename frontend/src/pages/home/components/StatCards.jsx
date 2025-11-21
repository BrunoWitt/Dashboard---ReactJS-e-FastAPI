import React from "react";
import Card from "./StatCard";

export const StatCards = ({ data }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
      <Card
        title="Total de vendas"
        value={data.total_vendas}
        percentage="+2.75%"
        positive={true}
        period="From Jan 1st - Jul 31st"
      />

      <Card
        title="Ticket Médio"
        value={data.ticket_medio}
        percentage="-1.01%"
        positive={false}
        period="From Jan 1st - Jul 31st"
      />

      <Card
        title="Lucro do ano"
        value={278054.24}
        percentage="+60.75%"
        positive={true}
        period="Previous 365 days"
      />
    </div>
  );
};
