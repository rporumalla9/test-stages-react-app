import { Card, Form, Button } from "react-bootstrap";
import "./aiStyles.css";

export default function AIChat() {
  return (
    <div className="ai-container">
      <Card className="ai-card shadow-sm">
        <Card.Body>
          <Card.Title className="ai-title">AI Assistant</Card.Title>

          <div className="ai-messages">
            <div className="ai-message user">Hello AI</div>
            <div className="ai-message ai">How can I help with your model?</div>
          </div>

          <Form className="ai-input-area">
            <Form.Control
              as="textarea"
              rows={2}
              placeholder="Ask your assistant..."
              autoComplete="off"
            />
            <Button className="ai-send-btn">Send</Button>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
}