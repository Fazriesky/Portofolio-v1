// LIBRARY REACT
import React, { useState } from "react";
// LIBRARY FRAMER MOTION
import { motion } from "framer-motion";
// LIBRARY SAYA
import { Muncul } from "../../utils/AnimasiHalaman";
import "./layanan.css";

const Layanan = () => {
  const [modal, setModal] = useState(0);

  const bukakanModal = (index) => {
    setModal(index);
  };
  return (
    <div className="layanan bagian" id="layanan">
      <motion.h2
        variants={Muncul("bawah", 0.3)}
        initial="hilang"
        whileInView={"ada"}
        viewport={{ once: false, amount: 0 }}
        className="bagian__judul"
      >
        Layanan
      </motion.h2>
      <motion.span
        variants={Muncul("bawah", 0.3)}
        initial="hilang"
        whileInView={"ada"}
        viewport={{ once: false, amount: 0 }}
        className="bagian__subjudul"
      >
        Apa Yang Saya Tawarkan
      </motion.span>

      <motion.div
        variants={Muncul("atas", 0.3)}
        initial="hilang"
        whileInView={"ada"}
        viewport={{ once: false, amount: 0 }}
        className="wadah__layanan wadah jaringan"
      >
        <div className="konten__layanan">
          <div>
            <i className="uil uil-web-grid ikon__layanan"></i>
            <h3 className="judul__layanan">Jasa Frontend</h3>
          </div>

          <span className="tombol__layanan" onClick={() => bukakanModal(1)}>
            Lihat Selengkapnya{" "}
            <i className="uil uil-arrow-right ikon__tombol-layanan"></i>
          </span>

          <div
            className={
              modal === 1 ? "modal__layanan modal-aktif" : "modal__layanan"
            }
          >
            <div className="modal__layanan-konten">
              <i
                onClick={() => bukakanModal(0)}
                className="uil uil-times modal__layanan-tutup"
              ></i>
              <h3 className="modal__layanan-judul">Jasa Frontend</h3>
              <p className="modal__layanan-deskripsi">
                Layanan ini mencakup pembuatan antarmuka pengguna yang responsif, rapi, dan mudah digunakan untuk website maupun aplikasi web. Saya fokus pada tampilan yang fungsional dan terintegrasi dengan baik ke sistem backend.
              </p>

              <ul className="modal__layanan-daftar jaringan">
                <li className="modal__layanan-daftar-item">
                  <i className="uil uil-check-circle modal__layanan-daftar-ikon"></i>
                  <p className="modal__layanan-info">
                    Pembuatan tampilan website menggunakan HTML, CSS, dan JavaScript
                  </p>
                </li>
                <li className="modal__layanan-daftar-item">
                  <i className="uil uil-check-circle modal__layanan-daftar-ikon"></i>
                  <p className="modal__layanan-info">
                    Desain responsif dengan Tailwind CSS
                  </p>
                </li>
                <li className="modal__layanan-daftar-item">
                  <i className="uil uil-check-circle modal__layanan-daftar-ikon"></i>
                  <p className="modal__layanan-info">
                    Pengembangan antarmuka menggunakan Laravel Blade
                  </p>
                </li>
                <li className="modal__layanan-daftar-item">
                  <i className="uil uil-check-circle modal__layanan-daftar-ikon"></i>
                  <p className="modal__layanan-info">
                    Integrasi frontend dengan RESTful API.
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="konten__layanan">
          <div>
            <i className="uil uil-setting ikon__layanan"></i>
            <h3 className="judul__layanan">Jasa Backend</h3>
          </div>

          <span className="tombol__layanan" onClick={() => bukakanModal(2)}>
            Lihat Selengkapnya{" "}
            <i className="uil uil-arrow-right ikon__tombol-layanan"></i>
          </span>

          <div
            className={
              modal === 2 ? "modal__layanan modal-aktif" : "modal__layanan"
            }
          >
            <div className="modal__layanan-konten">
              <i
                onClick={() => bukakanModal(0)}
                className="uil uil-times modal__layanan-tutup"
              ></i>
              <h3 className="modal__layanan-judul"> Jasa Backend</h3>
              <p className="modal__layanan-deskripsi">
                Layanan backend berfokus pada pengembangan sistem yang stabil, aman, dan scalable untuk mendukung kebutuhan aplikasi web. Saya menangani perancangan logika aplikasi, pengelolaan database, serta integrasi API agar sistem berjalan optimal.
              </p>

              <ul className="modal__layanan-daftar jaringan">
                <li className="modal__layanan-daftar-item">
                  <i className="uil uil-check-circle modal__layanan-daftar-ikon"></i>
                  <p className="modal__layanan-info">
                    Pengembangan backend menggunakan PHP (Laravel) dan Golang
                  </p>
                </li>
                <li className="modal__layanan-daftar-item">
                  <i className="uil uil-check-circle modal__layanan-daftar-ikon"></i>
                  <p className="modal__layanan-info">
                    Pembuatan dan integrasi RESTful API
                  </p>
                </li>
                <li className="modal__layanan-daftar-item">
                  <i className="uil uil-check-circle modal__layanan-daftar-ikon"></i>
                  <p className="modal__layanan-info">
                    IPerancangan dan pengelolaan database MySQL dan PostgreSQL
                  </p>
                </li>
                <li className="modal__layanan-daftar-item">
                  <i className="uil uil-check-circle modal__layanan-daftar-ikon"></i>
                  <p className="modal__layanan-info">
                    Implementasi authentication, authorization, dan middleware
                  </p>
                </li>
                <li className="modal__layanan-daftar-item">
                  <i className="uil uil-check-circle modal__layanan-daftar-ikon"></i>
                  <p className="modal__layanan-info">
                    Optimasi query dan struktur database untuk meningkatkan performa
                  </p>
                </li>
                <li className="modal__layanan-daftar-item">
                  <i className="uil uil-check-circle modal__layanan-daftar-ikon"></i>
                  <p className="modal__layanan-info">
                    Maintenance, debugging, dan pengembangan fitur backend lanjutan
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Layanan;
