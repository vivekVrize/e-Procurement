export default function Stepper({ steps, activeIndex = 0 }) {
  return (
    <div className="stepper">
      {steps.map((step, index) => (
        <div key={step} className="step">
          <div
            className={
              index <= activeIndex ? "step-dot active" : "step-dot"
            }
          />
          <div className={index <= activeIndex ? "step-label active" : "step-label"}>
            {step}
          </div>
        </div>
      ))}
    </div>
  );
}
