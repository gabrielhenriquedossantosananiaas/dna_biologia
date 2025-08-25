import { useEffect, useState } from "react";
import Spline from "@splinetool/react-spline";
import "./App.css";
import videosdas from '../public/videosdas.mp4'; // Importando o vídeo aqui
import { div } from "three/tsl";

function App() {
  const [scale, setScale] = useState(1);
  const [currentStep, setCurrentStep] = useState(1);

  useEffect(() => {
    // Carrega partículas
    if (window.particlesJS) {
      window.particlesJS.load("particles-js", "/particlesjs-config.json", () => {
        console.log("Particles.js loaded!");
      });
    }

    // Sequência de eventos
    const firstStep = setTimeout(() => {
      setScale(0.8);
    }, 3000);

    const secondStep = setTimeout(() => {
      setCurrentStep(2);
      setScale(1.2);
    }, 8000);

    const thirdStep = setTimeout(() => {
      setCurrentStep(3);
      setScale(0.8);
    }, 26000);

    return () => {
      clearTimeout(firstStep);
      clearTimeout(secondStep);
      clearTimeout(thirdStep);
    };
  }, []);

  const splineProps = () => {
    switch (currentStep) {
      case 1:
        return {
          scene: "https://prod.spline.design/ACUIhUiWyEBQ7Qdn/scene.splinecode",
          className: "spline-dna",
        };
      case 2:
        return {
          scene: "https://prod.spline.design/ACUIhUiWyEBQ7Qdn/scene.splinecode",
          className: "spline-dna spline-dna-moved",
        };
      case 3:
        return {
          scene: "https://prod.spline.design/ACUIhUiWyEBQ7Qdn/scene.splinecode",
          className: "spline-dna",
        };
      default:
        return {};
    }
  };

  const { scene, className } = splineProps();

  return (

    <div>
      {/* Partículas */}
      <div
        id="particles-js"
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          top: 0,
          left: 0,
          zIndex: -1,
        }}
      />

    

      {/* Cena do Spline */}
      <div
        className={className}
        style={{ transform: `scale(${scale})` }}
      >
        <Spline scene={scene} />
      </div>

      {/* Conteúdo dinâmico */}
      {currentStep === 1 && (
        <div className="container">
          <div className="texto1">
            O QUE É DNA? <br /> <br />O DNA é a molécula que guarda toda a informação genética da maioria dos seres vivos, funcionando como o “código da vida”
          </div>
        </div>
      )}

      {currentStep === 2 && (
        <div className="container2">
          <div className="texto2">
            COMPOSIÇÂO <br /> <br />Formado por nucleotídeos, o DNA possui a famosa estrutura de dupla hélice. É nela que se encontra o "manual de instruções" da vida.
          </div>
        </div>
      )}

      {currentStep === 3 && (
        <div className="container3">
           <div className="texto3">
O DNA guarda as instruções para a vida.
          </div>
          <video className="video"
            width="560"
            height="315"
            controls
            autoPlay
            muted
          >
            <source src={videosdas} type="video/mp4" />
            Seu navegador não suporta a tag de vídeo.
          </video>
        </div>
      )}
    </div>
  );
}

export default App;