import React from 'react';

export interface SidebarItemType {
  id: string;
  title: string;
  icon: React.ReactElement;
}

export interface ContentItemType {
  id: string;
  title: string;
  description: string;
  details: string;
  icon: React.ReactElement;
}

export interface LearnItemType {
  text: string;
  detail: string;
  icon: React.ReactElement;
}

export interface IntroSectionType {
  opening: string[];
  bridge: string[];
  learnTitle: string;
  learnItems: LearnItemType[];
  callToAction: string;
}

export interface ContentDataType {
  mainTitle: string;
  highlightedTitle: string;
  introSection: IntroSectionType;
  timelineTitle: string;
  items: ContentItemType[];
}