import '../CSS/Signin.css';
import { Link } from 'react-router-dom';
import uno from '../img/uno.jpg';

const Signin = () => {
  return (
    <div className="signin-wrapper">
      <div className="singin">

        <div className="tituloSignin">
          <h2>Share App</h2>
        </div>

        <div className="contenidoSignin">

          <div className="img-container">
            <img className="imalogin" src={uno} alt="registro" />
          </div>

          <div className="form-container">
            <div className="formularioSignin">
              <input type="text" placeholder="nombre" />
              <input type="password" placeholder="contraseña" />
              <button className="signiboton">Entrar</button>

              <p className="pregunta">
                <Link to="/Registro">¿no tienes cuenta?</Link>
              </p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Signin;
