// The screen of the support desk app, the same one for every brand.
export const screen = `
  <main class="cf-stack demo">
    <div class="demo__top">
      <h1 class="cf-page-title">Support desk</h1>
    </div>
    <cf-tabs label="Period">
      <cf-tabs-panel label="Today">
        <div class="cf-grid cf-grid--cols-3">
          <cf-card><cf-stat-block label="Open tickets" value="42" delta="11" direction="decrease" sentiment="positive" context="since yesterday"></cf-stat-block></cf-card>
          <cf-card><cf-stat-block label="First reply" value="38 min" delta="6 min" direction="decrease" sentiment="positive" context="since yesterday"></cf-stat-block></cf-card>
          <cf-card><cf-stat-block label="Waiting over an hour" value="5" delta="2" direction="increase" sentiment="negative" context="since yesterday"></cf-stat-block></cf-card>
        </div>
      </cf-tabs-panel>
      <cf-tabs-panel label="This week">
        <div class="cf-grid cf-grid--cols-3">
          <cf-card><cf-stat-block label="Open tickets" value="186" delta="24" direction="decrease" sentiment="positive" context="since last week"></cf-stat-block></cf-card>
          <cf-card><cf-stat-block label="First reply" value="44 min" delta="3 min" direction="increase" sentiment="negative" context="since last week"></cf-stat-block></cf-card>
          <cf-card><cf-stat-block label="Waiting over an hour" value="17" delta="9" direction="decrease" sentiment="positive" context="since last week"></cf-stat-block></cf-card>
        </div>
      </cf-tabs-panel>
      <cf-tabs-panel label="This month">
        <div class="cf-grid cf-grid--cols-3">
          <cf-card><cf-stat-block label="Open tickets" value="731" delta="58" direction="decrease" sentiment="positive" context="since last month"></cf-stat-block></cf-card>
          <cf-card><cf-stat-block label="First reply" value="41 min" delta="12 min" direction="decrease" sentiment="positive" context="since last month"></cf-stat-block></cf-card>
          <cf-card><cf-stat-block label="Waiting over an hour" value="64" delta="20" direction="decrease" sentiment="positive" context="since last month"></cf-stat-block></cf-card>
        </div>
      </cf-tabs-panel>
    </cf-tabs>
    <cf-card heading="Wait-time alert">
      <form class="cf-stack" id="alert">
        <cf-text-input label="Alert name" name="name" value="Long waits" required></cf-text-input>
        <cf-select label="Send the alert" name="channel" placeholder="Choose where" required></cf-select>
        <cf-radio-group label="How often" name="often" value="hour" inline></cf-radio-group>
        <cf-slider label="Alert when a customer waits longer than" name="minutes" value="30" min="5" max="120" step="5" unit="minutes"></cf-slider>
        <cf-checkbox label="Include weekends" name="weekends"></cf-checkbox>
        <div class="cf-cluster">
          <cf-button type="submit">Save</cf-button>
          <cf-button variant="secondary" id="cancel">Cancel</cf-button>
        </div>
      </form>
    </cf-card>
    <div id="saved" aria-live="polite"></div>
    <template id="saved-message"><cf-callout variant="success" heading="Alert saved" live></cf-callout></template>
  </main>
`;
