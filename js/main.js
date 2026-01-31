// READ MORE / READ LESS
function attachReadMore() {
  document.querySelectorAll(".read-more-btn").forEach(btn => {
    btn.onclick = () => {
      const moreText = btn.previousElementSibling.querySelector(".more-text");

      if (moreText.style.display === "inline") {
        moreText.style.display = "none";
        btn.textContent = "Read More";
      } else {
        moreText.style.display = "inline";
        btn.textContent = "Read Less";
      }
    };
  });
}

attachReadMore();

// ADD BLOG
publishBtn.addEventListener("click", () => {
  const title = blogTitle.value;
  const category = blogCategory.value;
  const content = blogContent.value;

  if (!title || !content) {
    alert("Please fill all fields");
    return;
  }

  const card = document.createElement("article");
  card.className = `blog-card ${category}`;

  card.innerHTML = `
    <span class="tag">${category.charAt(0).toUpperCase() + category.slice(1)}</span>
    <h3>${title}</h3>
    <p class="blog-text">
      ${content.substring(0, 120)}
      <span class="more-text">${content.substring(120)}</span>
    </p>
    <button class="read-more-btn">Read More</button>
  `;

  blogList.prepend(card);
  attachReadMore();

  blogTitle.value = "";
  blogContent.value = "";
});


const blogCategorySelect = document.getElementById("blogCategory");
const customCategoryInput = document.getElementById("customCategory");

blogCategorySelect.addEventListener("change", () => {
  if (blogCategorySelect.value === "Other") {
    customCategoryInput.style.display = "block";
  } else {
    customCategoryInput.style.display = "none";
    customCategoryInput.value = "";
  }
});