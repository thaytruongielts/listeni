import React from 'react';
import { Headphones } from 'lucide-react';

const AudioPlayer: React.FC = () => {
  return (
    <div className="w-full bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-8">
      <div className="bg-indigo-600 px-6 py-4 flex items-center gap-3">
        <Headphones className="text-white w-6 h-6" />
        <h2 className="text-white font-semibold text-lg">Audio Source</h2>
      </div>
      <div className="p-4 bg-gray-50">
        <iframe 
          width="100%" 
          height="166" 
          scrolling="no" 
          frameBorder="no" 
          allow="autoplay" 
          src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/soundcloud%253Atracks%253A2228430779&color=%234f46e5&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true&visual=false"
          title="IELTS Listening Audio"
          className="rounded-md"
        ></iframe>
        <div style={{
            fontSize: '10px', 
            color: '#cccccc',
            lineBreak: 'anywhere',
            wordBreak: 'normal',
            overflow: 'hidden',
            whiteSpace: 'nowrap',
            textOverflow: 'ellipsis', 
            fontFamily: 'Interstate,Lucida Grande,Lucida Sans Unicode,Lucida Sans,Garuda,Verdana,Tahoma,sans-serif',
            fontWeight: 100,
            marginTop: '4px'
        }}>
            <a href="https://soundcloud.com/th-y-tr-ng-ielts" title="Thầy Trường IELTS" target="_blank" rel="noreferrer" style={{color: '#cccccc', textDecoration: 'none'}}>Thầy Trường IELTS</a> · <a href="https://soundcloud.com/th-y-tr-ng-ielts/ielts-listening" title="ielts listening" target="_blank" rel="noreferrer" style={{color: '#cccccc', textDecoration: 'none'}}>ielts listening</a>
        </div>
      </div>
    </div>
  );
};

export default AudioPlayer;
