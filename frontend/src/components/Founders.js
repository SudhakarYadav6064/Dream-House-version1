import React from 'react';

function Founders() {
    return (
        <div style={{ textAlign: "center" }}>
            <h1>Founder of Dream House</h1>
            <br></br>
            <div className="card" style={{ display: "inline-block", width: "18rem" }}>
                <img style={{ height: "35vh" }} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-reMTROwKgLJT74sBvxDS_nTpAfWVZPDw_A&usqp=CAU" className="card-img-top" alt="Sudhakar Yadav" />
                <div className="card-body">
                    <h5 className="card-title">Sudhakar Yadav</h5>
                    <p className="card-text mb-1">Founder & Platform Admin</p>
                    <p className="card-text text-muted small">Founded Dream House in 2026</p>
                </div>
            </div>
        </div>
    );
}

export default Founders;
