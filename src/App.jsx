// src/App.jsx
import Navbar from './components/Navbar';
import AlumnoCard from './components/AlumnoCard';
import './App.css';
function App() {
  return (
    <>
      {/* 1. Insertamos el Navbar en la parte superior */}
      <Navbar />
      {/* 2. Contenedor principal de la página */}
      <div className="container">
        <h2 className="mb-4">Directorio de Alumnos</h2>
        <div className="row">
          {/* 3. Reutilizamos el componente AlumnoCard pasándole Props diferentes */}
          <AlumnoCard
            nombre="Daniel Puccio"
            carrera="Desarrollo de Software"
            estado="Matriculado"
          />
          <AlumnoCard
            nombre="Maria Perez"
            carrera="Diseño Gráfico"
            estado="Inactivo"
          />
          <AlumnoCard
            nombre="Carlos Mendoza"
            carrera="Administración Industrial"
            estado="Matriculado"
          />
          <AlumnoCard
            nombre="Lucía Fernández"
            carrera="Ingeniería de Ciberseguridad"
            estado="Matriculado"
          />
          <AlumnoCard
            nombre="Jorge Ramírez"
            carrera="Mecatrónica Industrial"
            estado="Inactivo"
          />
          <AlumnoCard
            nombre="Sofía Torres"
            carrera="Redes y Seguridad Informática"
            estado="Matriculado"
          />
          <AlumnoCard
            nombre="Andrés Castillo"
            carrera="Electrotecnia Industrial"
            estado="Matriculado"
          />
          <AlumnoCard
            nombre="Valeria Quispe"
            carrera="Soporte y Mantenimiento de Equipos"
            estado="Inactivo"
          />
          <AlumnoCard
            nombre="Mateo Silva"
            carrera="Desarrollo de Sistemas de Información"
            estado="Matriculado"
          />
          <AlumnoCard
            nombre="Camila Paredes"
            carrera="Diseño y Desarrollo Web"
            estado="Matriculado"
          />
          <AlumnoCard
            nombre="Diego Huamán"
            carrera="Mecánica Automotriz"
            estado="Matriculado"
          />
          <AlumnoCard
            nombre="Nicole Flores"
            carrera="Administración de Empresas"
            estado="Inactivo"
          />
          <AlumnoCard
            nombre="Sebastián Rojas"
            carrera="Computación e Informática"
            estado="Matriculado"
          />
          <AlumnoCard
            nombre=" Ariana Salazar"
            carrera="Diseño Gráfico Digital"
            estado="Matriculado"
          />
          <AlumnoCard
            nombre="Bruno Chávez"
            carrera="Electricidad Industrial"
            estado="Inactivo"
          />
          <AlumnoCard
            nombre="Natalia Espinoza"
            carrera="Gestión de Recursos Humanos"
            estado="Matriculado"
          />
          <AlumnoCard
            nombre="Kevin Navarro"
            carrera="Ingeniería de Software con IA"
            estado="Matriculado"
          />
          <AlumnoCard
            nombre="Paola Delgado"
            carrera="Marketing y Gestión Comercial"
            estado="Matriculado"
          />
        </div>
      </div>
    </>
  );
}
export default App;