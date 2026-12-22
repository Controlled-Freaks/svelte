<!-- a `role` attribute without a static text value is not treated as a known role -->
<div role onclick={() => {}}></div>
<div role onkeydown={() => {}}></div>
<footer role onkeydown={() => {}}></footer>
