import EventCard from "@/components/EventCard";
import ExploreBtn from "@/components/ExploreBtn";
import { events } from "./lib/constants";

const Page = () => {
  return (
    <section>
      <h1 className="text-center ">
        The Hub For Every Dev <br />
        Event You Can't Miss
        <p className="text-center mt-5 text-xl">
          Hackathons, Meetups, and Conferences, all in one place
        </p>
      </h1>
      <ExploreBtn />
      <div className="mt-20 space-y-7">
        <h3>Featured Events</h3>
        <ul className="events">
          {events.map((event) => (
            <li key={event.title}>
              <EventCard {...event} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Page;
