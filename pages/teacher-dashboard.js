export default function TeacherDashboard() {
	return `
    <main class="main dashboard">

      <section class="dashboard-profile">
        <img src="/icons/student-initials.png" alt="Initials icon"/>
        <div class="dashboard-profile-info">
          <h2><strong>Anna Brown</strong></h2>
          <p>Teacher</p>
        </div>
      </section>

      <section class="dashboard-grid">

        <a href="/top-students" data-link>
          <img src="/icons/top-students.png" alt="Top students icon"/>
          <p>Top students</p>
        </a>

        <a href="/add-results" data-link>
          <img src="/icons/add-results.png" alt="Add results icon"/>
          <p>Add results</p>
        </a>

        <a href="/view-results" data-link>
          <img src="/icons/results.png" alt="View results icon"/>
          <p>View results</p>
        </a>

        <a href="/profile" data-link>
          <img src="/icons/profile-icon.png" alt="Profile icon"/>
          <p>See profile</p>
        </a>

        <a href="/login" data-link>
          <img src="/icons/logout.png" alt="Logout icon"/>
          <p>Logout</p>
        </a>

      </section>

      <nav class="dashboard-side-menu"></nav>

    </main>
  `;
}