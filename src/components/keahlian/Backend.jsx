// LIBRARY REACT
import React from "react";

const Backend = () => {
  return (
    <div className="konten__keahlian">
      <h3 className="judul__keahlian">Backend</h3>
      <div className="kotak__keahlian">
        <div className="kelompok__keahlian">
          <div className="data__keahlian">
            <i className="bx bx-badge-check"></i>
            <div>
              <h3 className="nama__keahlian">PHP</h3>
              <span className="tingkat__keahlian">Lanjutan</span>
            </div>
          </div>
          <div className="data__keahlian">
            <i className="bx bx-badge-check"></i>
            <div>
              <h3 className="nama__keahlian">Golang</h3>
              <span className="tingkat__keahlian">Menengah</span>
            </div>
          </div>
        </div>
        <div className="kelompok__keahlian">
          <div className="data__keahlian">
            <i className="bx bx-badge-check"></i>
            <div>
              <h3 className="nama__keahlian">MySQL</h3>
              <span className="tingkat__keahlian">Lanjutan</span>
            </div>
          </div>
          <div className="data__keahlian">
            <i className="bx bx-badge-check"></i>
            <div>
              <h3 className="nama__keahlian">SQL</h3>
              <span className="tingkat__keahlian">Lanjutan</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Backend;
