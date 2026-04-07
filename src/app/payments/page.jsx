import React from "react";
import { DataTable } from "./dataTable";
import { columns } from "./columns";
import { users } from "../lib/data";

const PaymentPage = async () => {
  return (
    <div>
      <div className="my-7  p-2 bg-secondary rounded-md">
        <h1>All Payments</h1>
      </div>
      <DataTable columns={columns} data={users} />
    </div>
  );
};

export default PaymentPage;
