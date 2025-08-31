import { useState } from "react";
import "./Formulario.css";

export default function Formulario() {
  const [formData, setFormData] = useState({
    matricula: "",
    nombre: "",
    apellidos: "",
    edad: "",
    universidad: "",
    carrera: "",
  });

  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedData(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="myForm">
      <div className="segment">
        <h2>Formulario de Registro</h2>
      </div>

      <label>
        <input
          type="text"
          name="matricula"
          placeholder="Matrícula"
          value={formData.matricula}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        <input
          type="text"
          name="nombre"
          placeholder="Nombre"
          value={formData.nombre}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        <input
          type="text"
          name="apellidos"
          placeholder="Apellidos"
          value={formData.apellidos}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        <input
          type="number"
          name="edad"
          placeholder="Edad"
          value={formData.edad}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        <input
          type="text"
          name="universidad"
          placeholder="Universidad"
          value={formData.universidad}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        <input
          type="text"
          name="carrera"
          placeholder="Carrera"
          value={formData.carrera}
          onChange={handleChange}
          required
        />
      </label>

      <button type="submit" className="red">Enviar</button>

      {submittedData && (
        <div className="resultado">
          <h3>Datos ingresados:</h3>
          <p><strong>Matrícula:</strong> {submittedData.matricula}</p>
          <p><strong>Nombre:</strong> {submittedData.nombre}</p>
          <p><strong>Apellidos:</strong> {submittedData.apellidos}</p>
          <p><strong>Edad:</strong> {submittedData.edad}</p>
          <p><strong>Universidad:</strong> {submittedData.universidad}</p>
          <p><strong>Carrera:</strong> {submittedData.carrera}</p>
        </div>
      )}
    </form>
  );
}
