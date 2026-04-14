import React from "react";

function CreateTicket() {
  return (
    <div className="container">
      <div className="row p-5 mt-5 mb-5">
        <h1 className="fs-2">To create a ticket, select a relevant topic</h1>

        {/* Account Opening */}
        <div className="col-4 p-5 mt-2 mb-2">
          <h4>
            <i className="fa fa-plus-circle"></i> Account Opening
          </h4>
          <a href="">Online Account Opening</a><br />
          <a href="">Offline Account Opening</a><br />
          <a href="">NRI Account Opening</a><br />
          <a href="">Charges</a><br />
          <a href="">Getting Started</a><br />
        </div>

        {/* Your Zerodha Account */}
        <div className="col-4 p-5 mt-2 mb-2">
          <h4>
            <i className="fa fa-user"></i> Your Account
          </h4>
          <a href="">Profile Update</a><br />
          <a href="">Password Reset</a><br />
          <a href="">Bank Details</a><br />
          <a href="">Nominee Update</a><br />
          <a href="">Account Closure</a><br />
        </div>

        {/* Trading & Orders */}
        <div className="col-4 p-5 mt-2 mb-2">
          <h4>
            <i className="fa fa-line-chart"></i> Trading & Orders
          </h4>
          <a href="">Placing Orders</a><br />
          <a href="">Order Types</a><br />
          <a href="">Order Rejection</a><br />
          <a href="">Margins</a><br />
          <a href="">Intraday Trading</a><br />
        </div>

        {/* Funds */}
        <div className="col-4 p-5 mt-2 mb-2">
          <h4>
            <i className="fa fa-money"></i> Funds
          </h4>
          <a href="">Add Funds</a><br />
          <a href="">Withdraw Funds</a><br />
          <a href="">Fund Limits</a><br />
          <a href="">UPI / Netbanking</a><br />
          <a href="">Refund Status</a><br />
        </div>

        {/* Console & Reports */}
        <div className="col-4 p-5 mt-2 mb-2">
          <h4>
            <i className="fa fa-bar-chart"></i> Console & Reports
          </h4>
          <a href="">P&L Report</a><br />
          <a href="">Tax Statements</a><br />
          <a href="">Trade History</a><br />
          <a href="">Portfolio Analysis</a><br />
        </div>

        {/* IPO & Investments */}
        <div className="col-4 p-5 mt-2 mb-2">
          <h4>
            <i className="fa fa-briefcase"></i> IPO & Investments
          </h4>
          <a href="">Apply for IPO</a><br />
          <a href="">IPO Status</a><br />
          <a href="">Mutual Funds</a><br />
          <a href="">Long-term Investments</a><br />
        </div>

      </div>
    </div>
  );
}

export default CreateTicket;