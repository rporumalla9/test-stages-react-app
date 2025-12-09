import { Nav, Button } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { resetAll } from "../../redux/actions";
import "../../App.css";

const Sidebar = ({ activeStage, onChangeStage, onLogout, resetAllData }) => {
  const dispatch = useDispatch();

  const handleReset = () => {
    if (window.confirm("Are you sure you want to reset all data?")) {
      localStorage.removeItem("sapFormData");
      dispatch(resetAll());
    }
  };

  const handleLogout = () => {
    if (window.confirm("Logout now?")) {
      // Clear local stored data
      localStorage.removeItem("sapFormData");
      console.log("Logging out user, clearing stored data - localStorage(sapFormData).");
      // Optional: clear redux form data
      dispatch(resetAll());

      // Notify parent
      onLogout();
    }
  };

  const menuItems = [
    { id: "stage0", label: "Stage 0 – Current State" },
    { id: "stage1", label: "Stage 1 – End Goal" },
    { id: "stage2", label: "Stage 2 – Customer Success" },
    { id: "stage3", label: "Stage 3 – Delivery" },
    { id: "stage4", label: "Stage 4 – Sales & Pre-Sales" },
    { id: "stage5", label: "Stage 5 – Demand Generation" },
    { id: "stage6", label: "Stage 6 – Commercial Models" },
    { id: "stage7", label: "Stage 7 – Scenario Modelling" },
  ];

  return (
    <div className="bg-dark text-white h-100 d-flex flex-column p-3">
      <h5 className="text-center mb-4" style={{ color: "#0A6ED1" }}>SAP LTV Model</h5>

      <Nav className="flex-column mb-3">
        {menuItems.map((item) => (
          <Nav.Link
            key={item.id}
            className="text-white sidebar-item"
            active={activeStage === item.id}
            onClick={() => onChangeStage(item.id)}
          >
            {item.label}
          </Nav.Link>
        ))}
      </Nav>

      <div className="mt-auto d-flex flex-column gap-2">
        <Button variant="outline-light" size="sm" onClick={resetAllData}>
          Reset All Data
        </Button>

        <Button variant="danger" size="sm" onClick={handleLogout}>
          Logout
        </Button>
      </div>
    </div>
  );
};

export default Sidebar;
