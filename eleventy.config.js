module.exports = function(eleventyConfig) {
	eleventyConfig.addPassthroughCopy({
		"src/favicon.ico": "favicon.ico",
		"src/manifest.json": "manifest.json",
		"src/js": "js",
		"src/css": "css",
		"src/images": "images",
		"src/fonts": "fonts"
	});

  eleventyConfig.addWatchTarget("./src/css/");

	// Card shortcode
	eleventyConfig.addAsyncShortcode("card", async function(img, title, content, size, url="#", custom_class = '') {
		try {
			// Image handling
			let imgHtml = "";
			if(img && img !== "") {
				const imgPath = `/images/creatures/${img}`
				imgHtml = `<figure class="card-image">
					<img src="${imgPath}" width="800" height="533" alt="">
				</figure>`;
			}

			let sizeHtml = "";
			if(size && size !== "") {
				sizeHtml = `<span class="card-size-tag">${size}</span>`;
			}

			return `
<li class="card-container">
	<div class="card ${custom_class}">
		${imgHtml}
		<div class="card-body">
			<p class="card-title">
				<a class="card-link" href="${url}">${title}</a> ${sizeHtml}
			</p>
			<div class="card-content">
				<p>${content}</p>
			</div>
			<div class="card-footer">
				<a class="card-link" href="${url}">Read more about ${title}</a>
			</div>
		</div>
	</div>
</li>
			`;
		} catch (e) {
			return `-- not found --`;
		}
	});

	// Build page data from TOC
	function buildPagesFromTOC(collectionApi) {
		const allItems = collectionApi.getAll().filter(item => {
			return item.data.layout;
		});

		const tocData = require('./_data/toc.json');

		const itemsBySlug = {};
		allItems.forEach(item => {
			itemsBySlug[item.fileSlug] = item;
		});

		const pages = [];
		tocData.forEach(tocItem => {
			const mainItem = itemsBySlug[tocItem.slug];
			if (mainItem) {
				pages.push({
					fileSlug: mainItem.fileSlug,
					url: mainItem.url,
					data: mainItem.data,
					nav: tocItem.nav,
					tags: ["pages"]
				});
			}
		});

		return pages;
	}

	// Create a base collection of all pages
	eleventyConfig.addCollection("pages", function(collectionApi) {
		return buildPagesFromTOC(collectionApi);
	});

	// Create a collection with navigation properties that extends the pages collection
	eleventyConfig.addCollection("withNavigation", function(collectionApi) {
		const pages = buildPagesFromTOC(collectionApi);

		return pages.map((page, index) => {
			const navPage = { ...page };

			if (index > 0) {
				navPage.previous_url = pages[index - 1].url;
			}
			if (index < pages.length - 1) {
				navPage.next_url = pages[index + 1].url;
			}

			return navPage;
		});
	});

	return {
		dir: {
			input: "src",
			output: "_site",
			includes: "../_includes",
			layouts: "../_layouts",
			data: "../_data"
		}
	};
};