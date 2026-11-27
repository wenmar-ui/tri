import re

with open('src/App.tsx', 'r', encoding='utf-8') as f:
    content = f.read()

import_statement = "import { useLocation, useNavigate } from 'react-router-dom';\nimport { Helmet } from 'react-helmet-async';\n"
content = content.replace("import { useState, FormEvent, useEffect, useRef } from 'react';", "import { useState, FormEvent, useEffect, useRef } from 'react';\n" + import_statement)

state_def = """  const [activeTab, setActiveTab] = useState('home');
  const [swipeDirection, setSwipeDirection] = useState<'left' | 'right'>('right');
  const [articlesDeepLink, setArticlesDeepLink] = useState<string | null>(null);

  // Sync state with URL search parameters on mount and back/forward navigation
  useEffect(() => {
    const handlePopState = () => {
      const urlParams = new URLSearchParams(window.location.search);
      const tabParam = urlParams.get('tab') || 'home';
      const topicParam = urlParams.get('topic');
      
      const tabList = ['home', 'medicare', 'annuities', 'trust', 'taxes', 'magazine', 'articles', 'planning-tools', 'about', 'mission', 'privacy', 'terms', 'disclaimer'];
      if (tabList.includes(tabParam)) {
        setActiveTab(tabParam);
      }
      setArticlesDeepLink(topicParam || null);
    };

    window.addEventListener('popstate', handlePopState);
    
    // Parse URL on initial load
    handlePopState();

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);"""

new_state_def = """  const location = useLocation();
  const navigate = useNavigate();
  
  const pathPart = location.pathname.substring(1);
  const tabList = ['home', 'medicare', 'annuities', 'trust', 'taxes', 'magazine', 'articles', 'planning-tools', 'about', 'mission', 'privacy', 'terms', 'disclaimer'];
  
  const activeTab = tabList.includes(pathPart) ? pathPart : 'home';
  
  const urlParams = new URLSearchParams(location.search);
  const articlesDeepLink = urlParams.get('topic') || null;
  
  const [swipeDirection, setSwipeDirection] = useState<'left' | 'right'>('right');
"""

content = content.replace(state_def, new_state_def)

handle_def = """  const handleSetActiveTab = (newTab: string, topicId?: string | null) => {
    const tabList = ['home', 'medicare', 'annuities', 'trust', 'taxes', 'magazine', 'articles'];
    const prevIndex = tabList.indexOf(activeTab);
    const newIndex = tabList.indexOf(newTab);
    if (prevIndex !== -1 && newIndex !== -1 && prevIndex !== newIndex) {
      setSwipeDirection(newIndex > prevIndex ? 'right' : 'left');
    }
    setActiveTab(newTab);
    setArticlesDeepLink(topicId || null);

    // Update URL query parameters dynamically for SEO indexing and sharing
    const url = new URL(window.location.href);
    if (newTab === 'home') {
      url.searchParams.delete('tab');
    } else {
      url.searchParams.set('tab', newTab);
    }
    if (topicId) {
      url.searchParams.set('topic', topicId);
    } else {
      url.searchParams.delete('topic');
    }
    window.history.pushState({}, '', url.toString());

    // Smoothly scroll back to the hero section at the top of the viewport
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };"""

new_handle_def = """  const handleSetActiveTab = (newTab: string, topicId?: string | null) => {
    const tabList = ['home', 'medicare', 'annuities', 'trust', 'taxes', 'magazine', 'articles'];
    const prevIndex = tabList.indexOf(activeTab);
    const newIndex = tabList.indexOf(newTab);
    if (prevIndex !== -1 && newIndex !== -1 && prevIndex !== newIndex) {
      setSwipeDirection(newIndex > prevIndex ? 'right' : 'left');
    }

    let targetUrl = newTab === 'home' ? '/' : `/${newTab}`;
    if (topicId) {
      targetUrl += `?topic=${topicId}`;
    }
    navigate(targetUrl);

    // Smoothly scroll back to the hero section at the top of the viewport
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };"""

content = content.replace(handle_def, new_handle_def)

with open('src/App.tsx', 'w', encoding='utf-8') as f:
    f.write(content)
