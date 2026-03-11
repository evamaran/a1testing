export default function AddPage({ item, srcMob, srcDesktop }) {
  return /*HTML*/ `
   <main>
     <nav class="navBreadCrumbs" aria-label="Breadcrumb">
    <ol class="breadcrumbs">
      <li><a href="/dashboard">Dashboard</a></li>
      <li><a aria-current="page">Add ${item}</a></li>
    </ol>
  </nav>
     <section class="main addSpace">
      <h1> Add ${item}</h1>
      <p class="add-space-after" >To add ${item}, upload an Excel spreadsheet with this format:</p>
       <img class="table-img mobile" src="${srcMob}"> 
      <img class="table-img desktop add-space-after" src="${srcDesktop}">

      <label for="fileInput" class="btn-green" id="btnImportData">Upload +</label>
      <input type="file" id="fileInput" class="add-hidden"/>
      <a class="btn-blue" href="/dashboard" data-link>Back to dashboard</a>
     </section>
    </main>
    `;
}
