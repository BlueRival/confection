import 'design-system/styles.css';
import { render } from 'solid-js/web';
import { CfButton } from 'design-system/solid';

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
