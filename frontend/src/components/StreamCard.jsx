import React from 'react';
import { Eye, MapPin, DollarSign, Clock, Wifi, Play, ExternalLink } from 'lucide-react';

const StreamCard = ({ stream, onClick }) => {
  const [showShare, setShowShare] = React.useState(false);
  const shareUrl = stream.youtubeUrl || window.location.href;
  const shareText = `Check out this livestream: ${stream.title}`;
  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl);
    alert('Livestream link copied to clipboard!');
  };
  return (
    <div 
      onClick={onClick}
      className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer group"
    >
      {/* Keep the card preview clean; open the stream modal to play the video. */}
      <div className="relative overflow-hidden">
        <img
          src={stream.thumbnail}
          alt={stream.title}
          className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {stream.youtubeUrl && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/10 transition-colors group-hover:bg-black/25">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-emerald-700 shadow-xl backdrop-blur-sm transition-transform group-hover:scale-110">
              <Play className="ml-1 h-6 w-6 fill-current" />
            </span>
          </div>
        )}
        {/* Live Badge */}
        {stream.isLive && (
          <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
            <Wifi className="h-3 w-3" />
            LIVE
          </div>
        )}
        {/* Viewers */}
        <div className="absolute top-4 right-4 bg-black/60 text-white px-3 py-1 rounded-full text-sm flex items-center gap-1">
          <Eye className="h-3 w-3" />
          {stream.viewers.toLocaleString()}
        </div>
        {/* Price Badge */}
        {stream.price && stream.bookingAvailable && (
          <div className="absolute bottom-4 right-4 bg-orange-600 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
            <DollarSign className="h-3 w-3" />
            {stream.price}
          </div>
        )}
      </div>

      {/* Share Livestream Button for First Card */}
      {stream.id === 1 && (
        <div className="mt-4 text-center">
          <button
            className="bg-emerald-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-emerald-700 transition"
            onClick={() => setShowShare(!showShare)}
          >
            Share Livestream
          </button>
          {showShare && (
            <div className="mt-4 p-4 bg-slate-50 rounded-xl shadow border border-slate-200 flex flex-col gap-3 items-center">
              <div className="font-semibold text-slate-700 mb-2">Share this livestream:</div>
              <div className="flex gap-4">
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-500 text-white px-4 py-2 rounded-full font-medium hover:bg-green-600 transition"
                >
                  WhatsApp
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-blue-500 text-white px-4 py-2 rounded-full font-medium hover:bg-blue-600 transition"
                >
                  Twitter
                </a>
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-blue-700 text-white px-4 py-2 rounded-full font-medium hover:bg-blue-800 transition"
                >
                  Facebook
                </a>
                <button
                  onClick={handleCopy}
                  className="bg-slate-300 text-slate-800 px-4 py-2 rounded-full font-medium hover:bg-slate-400 transition"
                >
                  Copy Link
                </button>
              </div>
              <button
                className="mt-2 px-6 py-2 bg-emerald-600 text-white rounded-full font-semibold hover:bg-emerald-700 transition"
                onClick={() => setShowShare(false)}
              >
                Close
              </button>
            </div>
          )}
        </div>
      )}

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-slate-800 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors">
          {stream.title}
        </h3>
        <div className="mb-4 flex items-center justify-between gap-3">
          <p className="flex min-w-0 items-center gap-2 text-sm text-slate-600">
            <MapPin className="h-4 w-4 shrink-0 text-emerald-600" />
            <span className="truncate">{stream.location}</span>
          </p>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(stream.location)}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(event) => event.stopPropagation()}
            className="inline-flex shrink-0 items-center gap-1 rounded-full border border-emerald-200 px-3 py-1.5 text-xs font-semibold text-emerald-700 transition-colors hover:border-emerald-600 hover:bg-emerald-50"
          >
            View map
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
        <p className="text-slate-500 text-sm mb-4 line-clamp-2">
          {stream.description}
        </p>
        <div className="flex items-center justify-between">
          <div className="text-sm text-slate-600">
            By {stream.streamer}
          </div>
          {stream.bookingAvailable && (
            <div className="flex items-center gap-1 text-emerald-600 text-sm font-medium">
              <Clock className="h-3 w-3" />
              {stream.duration}
            </div>
          )}
        </div>
        {/* Booking Available Badge */}
        {stream.bookingAvailable && (
          <div className="mt-4 text-center">
            <span className="inline-block bg-emerald-100 text-emerald-800 text-sm font-medium px-3 py-1 rounded-full">
              Booking Available
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default StreamCard;