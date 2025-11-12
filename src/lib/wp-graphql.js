// src/lib/wp-graphql.js

const API_URL = 'https://schurrerpame.com/astro-headless/graphql'; // 👈 ¡Cambia esto!

async function fetchAPI(query, { variables } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  const res = await fetch(API_URL, {
    method: 'POST',
    headers,
    body: JSON.stringify({ query, variables }),
  });

  const json = await res.json();

  if (json.errors) {
    console.error('GraphQL errors:', json.errors);
    throw new Error('Failed to fetch API');
  }

  return json.data;
}

export async function getAllPages() {
   const data = await fetchAPI(`
    query AllPages {
      pages(first: 100, where: { status: PUBLISH }) {
        nodes {
          slug
          title
        }
      }
    }
  `);
  return data.pages.nodes;
}


export async function getAllPosts() {
  const data = await fetchAPI(`
    query AllPosts {
      posts(first: 100) {
        nodes {
          id
          title
          slug
          content
          date
          featuredImage {
            node {
              sourceUrl
            }
          }
        }
      }
    }
  `);
  return data.posts.nodes;
}

export async function getPostBySlug(slug) {
  const data = await fetchAPI(`
    query PostBySlug($slug: String!) {
      postBy(slug: $slug) {
        id
        title
        content
        date
        slug
        featuredImage {
          node {
            sourceUrl
          }
        }
      }
    }
  `, { variables: { slug } });
  return data.postBy;
}
export async function getPageBySlug(slug) {
  const data = await fetchAPI(`
    query PageBySlug($slug: String!) {
      pageBy(uri: $slug) {
        title
        content
        slug
        date
      }
    }
  `, { variables: { slug } });
  return data.pageBy;
}
