import { Calendar, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EventCardProps {
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  imageUrl: string;
  buttonText: string;
  onButtonClick?: () => void;
}

export default function EventCard({ 
  title, 
  date, 
  time, 
  location, 
  description, 
  imageUrl, 
  buttonText,
  onButtonClick 
}: EventCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow overflow-hidden">
      <img 
        src={imageUrl}
        alt={title}
        className="w-full h-48 object-cover"
      />
      <div className="p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="bg-naacp-navy text-white px-3 py-1 rounded text-sm text-center min-w-[60px]">
            <div className="font-medium">{date}</div>
          </div>
          <div className="text-sm text-gray-600 flex items-center">
            <Calendar className="w-4 h-4 mr-1" />
            {time}
          </div>
        </div>
        <h3 className="text-xl font-semibold text-naacp-navy mb-3">{title}</h3>
        <p className="text-gray-600 mb-4">{description}</p>
        <div className="flex items-center text-sm text-gray-500 mb-4">
          <MapPin className="w-4 h-4 mr-2 text-naacp-gold" />
          <span>{location}</span>
        </div>
        <Button 
          onClick={onButtonClick}
          className="w-full bg-naacp-gold text-naacp-navy hover:bg-yellow-400 font-medium"
        >
          {buttonText}
        </Button>
      </div>
    </div>
  );
}
