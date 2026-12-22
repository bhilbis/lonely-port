/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"
import React, { createContext, useContext, useState, useEffect, useMemo, ReactNode } from 'react';
import { allProjects, categories } from '@/lib/data';

const techStacks: { id: string; label: string; color: string }[] = [
  { id: 'all', label: 'All Tech', color: 'from-gray-400 to-gray-600' },
];

type ProjectContextType = {
  activeProject: number;
  setActiveProject: (index: number) => void;
  isAutoPlay: boolean | null;
  setIsAutoPlay: (isPlaying: boolean) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  selectedTech: string;
  setSelectedTech: (tech: string) => void;
  isFilterMenuOpen: boolean;
  setIsFilterMenuOpen: (isOpen: boolean) => void;
  isMobile: boolean;
  filteredProjects: any[];
  availableCategories: any[];
  availableTechs: any[];
  currentProject: any;
};

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

export const ProjectProvider = ({ children }: { children: ReactNode }) => {
  const [activeProject, setActiveProject] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState<boolean | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedTech, setSelectedTech] = useState('all');
  const [isFilterMenuOpen, setIsFilterMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)');
    setIsMobile(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const filteredProjects = useMemo(() => {
    return allProjects.filter(project => {
      const categoryMatch = selectedCategory === 'all' || project.category === selectedCategory;
      const techMatch = selectedTech === 'all' || 
        project.tech.some((t) => t.toLowerCase() === selectedTech.toLowerCase());
      return categoryMatch && techMatch;
    });
  }, [selectedCategory, selectedTech]);

  const availableCategories = useMemo(() => {
    const categorySet = new Set<string>();
    allProjects.forEach((project) => {
      categorySet.add(project.category);
    });

    return categories.filter((cat) =>
      cat.id === 'all' || categorySet.has(cat.id)
    );
}, []);

  const availableTechs = useMemo(() => {
    const validTechSet = new Set<string>();

    allProjects.forEach((project) => {
      const categoryMatch = selectedCategory === 'all' || project.category === selectedCategory;
      if (!categoryMatch) return;

      project.tech.forEach((tech) => validTechSet.add(tech.toLowerCase()));
    });

    return techStacks.filter((stack) => 
      stack.id === 'all' || validTechSet.has(stack.id)
    );
  }, [selectedCategory]);

  useEffect(() => {
    const validPrimaryTechs = new Set<string>();

    allProjects.forEach(project => {
        if (selectedCategory !== 'all' && project.category !== selectedCategory) return;

        project.tech.forEach((tech) => validPrimaryTechs.add(tech.toLowerCase()));
    });

    if (selectedTech !== 'all' && !validPrimaryTechs.has(selectedTech)) {
      setSelectedTech('all');
    }
  }, [selectedCategory, selectedTech]);

  useEffect(() => {
    setActiveProject(0);
    setIsAutoPlay(false);
  }, [selectedCategory, selectedTech]);

  useEffect(() => {
    if (isAutoPlay === null) setIsAutoPlay(true);
  }, [isAutoPlay]);

  useEffect(() => {
    if (!isAutoPlay || filteredProjects.length === 0) return;
    
    const interval = setInterval(() => {
      setActiveProject((prev) => (prev + 1) % filteredProjects.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlay, filteredProjects.length]);

  const currentProject = filteredProjects.length > 0 
  ? (filteredProjects[activeProject] || filteredProjects[0])
  : allProjects[0];

  const value = {
    activeProject,
    setActiveProject,
    isAutoPlay,
    setIsAutoPlay,
    selectedCategory,
    setSelectedCategory,
    selectedTech,
    setSelectedTech,
    isFilterMenuOpen,
    setIsFilterMenuOpen,
    isMobile,
    filteredProjects,
    availableCategories,
    availableTechs,
    currentProject
  };

  return (
    <ProjectContext.Provider value={value}>
      {children}
    </ProjectContext.Provider>
  );
};

export const useProjectContext = () => {
  const context = useContext(ProjectContext);
  if (context === undefined) {
    throw new Error('useProjectContext must be used within a ProjectProvider');
  }
  return context;
};