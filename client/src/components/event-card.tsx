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
    <div className="bg-soft-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden">
      <img
        src={imageUrl}
        alt={title}
        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
      />
      <div className="p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="bg-atlantic-blue text-soft-white px-3 py-1 rounded-xl text-sm text-center min-w-[60px]">
            <div className="font-medium">{date}</div>
          </div>
          <div className="text-sm text-gray-600 flex items-center">
            <Calendar className="w-4 h-4 mr-1" />
            {time}
          </div>
        </div>
        <h3 className="text-xl font-semibold text-atlantic-blue mb-3">{title}</h3>
        <p className="text-gray-600 mb-4">{description}</p>
        <div className="flex items-center text-sm text-gray-500 mb-4">
          <MapPin className="w-4 h-4 mr-2 text-golden-sun" />
          <span>{location}</span>
        </div>
        <Button
          onClick={onButtonClick}
          className="w-full bg-golden-sun text-atlantic-blue hover:bg-yellow-300 font-medium transition-all duration-300"
        >
          {buttonText}
        </Button>
      </div>
    </div>
  );
}
