import React from 'react';
import StorySprite from './StorySprite';
export default function AnimalArt({type}){return <StorySprite name={['dog','crow','cat'][type]} className={`animal-art animal-${type}`}/>}
