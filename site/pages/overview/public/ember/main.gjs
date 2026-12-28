import 'design-system/styles.css';
import { on } from '@ember/modifier';
import { renderComponent } from '@ember/renderer';
import { CfButton } from 'design-system/ember';

const save = () => console.log('Saved');
const cancel = () => console.log('Cancelled');

const App = <template>
  <div class="cf-cluster">
    <CfButton {{on "click" save}}>Save</CfButton>
    <CfButton @variant="secondary" {{on "click" cancel}}>Cancel</CfButton>
  </div>
</template>;

renderComponent(App, { into: document.getElementById('app') });
