import { TimelineEvent } from "@/data/sampleCows";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface TimelineProps {
  events: TimelineEvent[];
}

const Timeline = ({ events }: TimelineProps) => {
  const getEventIcon = (type: string) => {
    switch (type) {
      case 'insemination':
        return '🔬';
      case 'pregnancy_test':
        return '🧪';
      case 'delivery':
        return '🐄';
      case 'medical':
        return '🏥';
      default:
        return '📅';
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Timeline</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {events?.map((event, index) => (
            <div key={index} className="flex items-start gap-3">
              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-sm">
                {getEventIcon(event.type)}
              </div>
              <div className="flex-1">
                <div className="font-medium capitalize">{event.description}</div>
                <div className="text-sm text-muted-foreground">{event.date}</div>
              </div>
            </div>
          )) || (
            <div className="text-muted-foreground text-center py-4">
              No timeline events available
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default Timeline;