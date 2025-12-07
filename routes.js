import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/Humanoid-AI-Textbook/blog',
    component: ComponentCreator('/Humanoid-AI-Textbook/blog', '601'),
    exact: true
  },
  {
    path: '/Humanoid-AI-Textbook/blog/archive',
    component: ComponentCreator('/Humanoid-AI-Textbook/blog/archive', 'c7a'),
    exact: true
  },
  {
    path: '/Humanoid-AI-Textbook/blog/authors',
    component: ComponentCreator('/Humanoid-AI-Textbook/blog/authors', '75a'),
    exact: true
  },
  {
    path: '/Humanoid-AI-Textbook/blog/authors/all-sebastien-lorber-articles',
    component: ComponentCreator('/Humanoid-AI-Textbook/blog/authors/all-sebastien-lorber-articles', '852'),
    exact: true
  },
  {
    path: '/Humanoid-AI-Textbook/blog/authors/yangshun',
    component: ComponentCreator('/Humanoid-AI-Textbook/blog/authors/yangshun', 'de0'),
    exact: true
  },
  {
    path: '/Humanoid-AI-Textbook/blog/first-blog-post',
    component: ComponentCreator('/Humanoid-AI-Textbook/blog/first-blog-post', '577'),
    exact: true
  },
  {
    path: '/Humanoid-AI-Textbook/blog/long-blog-post',
    component: ComponentCreator('/Humanoid-AI-Textbook/blog/long-blog-post', 'cf2'),
    exact: true
  },
  {
    path: '/Humanoid-AI-Textbook/blog/mdx-blog-post',
    component: ComponentCreator('/Humanoid-AI-Textbook/blog/mdx-blog-post', 'be8'),
    exact: true
  },
  {
    path: '/Humanoid-AI-Textbook/blog/tags',
    component: ComponentCreator('/Humanoid-AI-Textbook/blog/tags', '074'),
    exact: true
  },
  {
    path: '/Humanoid-AI-Textbook/blog/tags/docusaurus',
    component: ComponentCreator('/Humanoid-AI-Textbook/blog/tags/docusaurus', 'c27'),
    exact: true
  },
  {
    path: '/Humanoid-AI-Textbook/blog/tags/facebook',
    component: ComponentCreator('/Humanoid-AI-Textbook/blog/tags/facebook', '77d'),
    exact: true
  },
  {
    path: '/Humanoid-AI-Textbook/blog/tags/hello',
    component: ComponentCreator('/Humanoid-AI-Textbook/blog/tags/hello', 'd42'),
    exact: true
  },
  {
    path: '/Humanoid-AI-Textbook/blog/tags/hola',
    component: ComponentCreator('/Humanoid-AI-Textbook/blog/tags/hola', '4cc'),
    exact: true
  },
  {
    path: '/Humanoid-AI-Textbook/blog/welcome',
    component: ComponentCreator('/Humanoid-AI-Textbook/blog/welcome', '7dc'),
    exact: true
  },
  {
    path: '/Humanoid-AI-Textbook/markdown-page',
    component: ComponentCreator('/Humanoid-AI-Textbook/markdown-page', 'd09'),
    exact: true
  },
  {
    path: '/Humanoid-AI-Textbook/docs',
    component: ComponentCreator('/Humanoid-AI-Textbook/docs', '126'),
    routes: [
      {
        path: '/Humanoid-AI-Textbook/docs',
        component: ComponentCreator('/Humanoid-AI-Textbook/docs', '957'),
        routes: [
          {
            path: '/Humanoid-AI-Textbook/docs',
            component: ComponentCreator('/Humanoid-AI-Textbook/docs', '796'),
            routes: [
              {
                path: '/Humanoid-AI-Textbook/docs/capstone',
                component: ComponentCreator('/Humanoid-AI-Textbook/docs/capstone', 'e3d'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Humanoid-AI-Textbook/docs/intro',
                component: ComponentCreator('/Humanoid-AI-Textbook/docs/intro', 'd8b'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Humanoid-AI-Textbook/docs/introduction',
                component: ComponentCreator('/Humanoid-AI-Textbook/docs/introduction', 'c3b'),
                exact: true
              },
              {
                path: '/Humanoid-AI-Textbook/docs/nvidia-isaac',
                component: ComponentCreator('/Humanoid-AI-Textbook/docs/nvidia-isaac', '79c'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Humanoid-AI-Textbook/docs/physical-ai',
                component: ComponentCreator('/Humanoid-AI-Textbook/docs/physical-ai', '15c'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Humanoid-AI-Textbook/docs/ros2-basics',
                component: ComponentCreator('/Humanoid-AI-Textbook/docs/ros2-basics', '5e4'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Humanoid-AI-Textbook/docs/simulation',
                component: ComponentCreator('/Humanoid-AI-Textbook/docs/simulation', '44a'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Humanoid-AI-Textbook/docs/tutorial-basics/congratulations',
                component: ComponentCreator('/Humanoid-AI-Textbook/docs/tutorial-basics/congratulations', '583'),
                exact: true
              },
              {
                path: '/Humanoid-AI-Textbook/docs/tutorial-basics/create-a-blog-post',
                component: ComponentCreator('/Humanoid-AI-Textbook/docs/tutorial-basics/create-a-blog-post', '36f'),
                exact: true
              },
              {
                path: '/Humanoid-AI-Textbook/docs/tutorial-basics/create-a-document',
                component: ComponentCreator('/Humanoid-AI-Textbook/docs/tutorial-basics/create-a-document', 'c12'),
                exact: true
              },
              {
                path: '/Humanoid-AI-Textbook/docs/tutorial-basics/create-a-page',
                component: ComponentCreator('/Humanoid-AI-Textbook/docs/tutorial-basics/create-a-page', 'e74'),
                exact: true
              },
              {
                path: '/Humanoid-AI-Textbook/docs/tutorial-basics/deploy-your-site',
                component: ComponentCreator('/Humanoid-AI-Textbook/docs/tutorial-basics/deploy-your-site', '612'),
                exact: true
              },
              {
                path: '/Humanoid-AI-Textbook/docs/tutorial-basics/markdown-features',
                component: ComponentCreator('/Humanoid-AI-Textbook/docs/tutorial-basics/markdown-features', 'b4c'),
                exact: true
              },
              {
                path: '/Humanoid-AI-Textbook/docs/tutorial-extras/manage-docs-versions',
                component: ComponentCreator('/Humanoid-AI-Textbook/docs/tutorial-extras/manage-docs-versions', '336'),
                exact: true
              },
              {
                path: '/Humanoid-AI-Textbook/docs/tutorial-extras/translate-your-site',
                component: ComponentCreator('/Humanoid-AI-Textbook/docs/tutorial-extras/translate-your-site', 'a81'),
                exact: true
              },
              {
                path: '/Humanoid-AI-Textbook/docs/whisper-vla',
                component: ComponentCreator('/Humanoid-AI-Textbook/docs/whisper-vla', '2b7'),
                exact: true,
                sidebar: "tutorialSidebar"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    path: '/Humanoid-AI-Textbook/',
    component: ComponentCreator('/Humanoid-AI-Textbook/', '73e'),
    exact: true
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
