$(document).ready(function () {
  // 1. Set current year in footer and current date in Bio-Data
  const now = new Date();
  $("#year").text(now.getFullYear());
  $("#today-date").text(now.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric"
  }));

  // 2. Smooth fade-in animation on page load
  $(".fade-in").hide().fadeIn(500);

  // 3. Persistent Dark Mode toggle
  if (localStorage.getItem("theme") === "dark") {
    $("body").addClass("dark-mode");
    $("#theme-toggle").text("Light Mode");
  }

  $("#theme-toggle").on("click", function () {
    $("body").toggleClass("dark-mode");
    const isDark = $("body").hasClass("dark-mode");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    $(this).text(isDark ? "Light Mode" : "Dark Mode");
  });

  // 4. Skill category filter on Resume page
  $(".filter-btn").on("click", function () {
    $(".filter-btn").removeClass("active");
    $(this).addClass("active");

    const filter = $(this).data("filter");
    if (filter === "all") {
      $(".skill-tags li").fadeIn(200);
    } else {
      $(".skill-tags li").hide();
      $(`.skill-tags li[data-category="${filter}"]`).fadeIn(200);
    }
  });

  // 5. Expand / Collapse project details
  $(".toggle-details").on("click", function () {
    const details = $(this).closest(".project-item").find(".project-details");
    details.slideToggle(250);
    $(this).text($(this).text() === "Hide Details" ? "Show Details" : "Hide Details");
  });

  // 6. Print / Save as PDF button
  $("#print-btn").on("click", function () {
    window.print();
  });
});
