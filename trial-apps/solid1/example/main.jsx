// The example of the project page (site/pages/overview/public/solid/main.jsx) with the two lines that differ in SolidJS 1.
import 'design-system/styles.css';
import { render } from 'solid-js/web';
import { CfButton } from 'design-system/solid-1';

const save = () => console.log('Saved');
const cancel = () => console.log('Cancelled');

const App = () => (
  <div class="cf-cluster">
    <CfButton onClick={save}>Save</CfButton>
    <CfButton variant="secondary" onClick={cancel}>
      Cancel
    </CfButton>
  </div>
);

render(() => <App />, document.getElementById('app'));
