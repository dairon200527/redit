import '../CSS/Signin.css';
import { Link } from 'react-router-dom';
import uno from '../img/uno.jpg';

const Registro = () => {
  return (
    <div className="signin-wrapper">
      <div className="singin">

        <div className="tituloSignin">
          <h2>Share App</h2>
        </div>

        <div className="contenidoSignin">

          {/* contenedor de la imagen */}
          <div className="img-container">
            <img className="imalogin" src={uno} alt="registro" />
          </div>

          {/* contenedor del formulario */}
          <div className="form-container">
            <div className="formularioSignin">

              <input type="text" placeholder="Nombre completo" />
              <input type="email" placeholder="Correo electrónico" />
              <input type="password" placeholder="Contraseña" />
              <input type="password" placeholder="Confirmar contraseña" />

              <button className="signiboton">Registrarse</button>

              <p className="pregunta">
                <Link to="/Signin">¿ya tienes cuenta?</Link>
              </p>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Registro;
