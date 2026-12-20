import 'design-system/fonts.css';
import 'design-system/tokens.css';
import 'design-system/elements.css';
import 'design-system/icons.css';
import { createRoot } from 'react-dom/client';
import { CfButton } from 'design-system/react';

const save = () => console.log('Saved');
const cancel = () => console.log('Cancelled');

const App = () => (
  <div className="cf-cluster">
    <CfButton onClick={save}>Save</CfButton>
    <CfButton variant="secondary" onClick={cancel}>
      Cancel
    </CfButton>
  </div>
);

createRoot(document.getElementById('app')).render(<App />);
