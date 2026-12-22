import { sanityClient } from '../lib/sanityClient';
import { schoolInfo, parentInfo, roomsData } from '../data/schoolData';

const TOUR_DATA_QUERY = `{
  "settings": *[_type == "schoolSettings"][0]{
    name,
    slogan,
    address,
    phone,
    email,
    website,
    "logo": logo.asset->url,
    parentDescription,
    daycareHours,
    canteenInfo,
    clubs,
    recruitmentInfo
  },
  "rooms": *[_type == "room"] | order(order asc) {
    "id": _id,
    title,
    imagePlaceholder,
    "image": image.asset->url,
    hotspots[]{
      _key,
      title,
      fact,
      x,
      y,
      quiz{
        question,
        options,
        correctIndex
      }
    }
  }
}`;

export async function fetchTourContent() {
  const fallback = {
    school: schoolInfo,
    parent: parentInfo,
    rooms: roomsData,
  };

  if (!sanityClient) {
    return fallback;
  }

  try {
    const data = await sanityClient.fetch(TOUR_DATA_QUERY);

    const hasRooms = Array.isArray(data?.rooms) && data.rooms.length > 0;
    const rooms = hasRooms
      ? data.rooms.map((room, rIdx) => ({
          id: room.id || `room-${rIdx}`,
          title: room.title || `Sala ${rIdx + 1}`,
          image: room.image || null,
          imagePlaceholder: room.imagePlaceholder || 'BRAK ZDJĘCIA SALI',
          hotspots: Array.isArray(room.hotspots)
            ? room.hotspots.map((spot, sIdx) => ({
                id: spot._key || `${room.id || rIdx}-spot-${sIdx}`,
                title: spot.title || 'Ciekawostka',
                fact: spot.fact || '',
                x: typeof spot.x === 'number' ? spot.x : 50,
                y: typeof spot.y === 'number' ? spot.y : 50,
                quiz:
                  spot.quiz && spot.quiz.question && Array.isArray(spot.quiz.options)
                    ? {
                        question: spot.quiz.question,
                        options: spot.quiz.options,
                        correctIndex:
                          typeof spot.quiz.correctIndex === 'number' ? spot.quiz.correctIndex : 0,
                      }
                    : undefined,
              }))
            : [],
        }))
      : roomsData;

    const settings = data?.settings || {};
    const school = {
      ...schoolInfo,
      ...(settings.name ? { name: settings.name } : {}),
      ...(settings.slogan ? { slogan: settings.slogan } : {}),
      ...(settings.address ? { address: settings.address } : {}),
      ...(settings.phone ? { phone: settings.phone } : {}),
      ...(settings.email ? { email: settings.email } : {}),
      ...(settings.website ? { website: settings.website } : {}),
      ...(settings.logo ? { logo: settings.logo } : {}),
    };

    const parent = {
      ...parentInfo,
      ...(settings.daycareHours ? { daycareHours: settings.daycareHours } : {}),
      ...(settings.canteenInfo ? { canteenInfo: settings.canteenInfo } : {}),
      ...(Array.isArray(settings.clubs) && settings.clubs.length > 0
        ? { clubs: settings.clubs }
        : {}),
      ...(settings.recruitmentInfo ? { recruitmentInfo: settings.recruitmentInfo } : {}),
      ...(settings.parentDescription ? { parentDescription: settings.parentDescription } : {}),
    };

    return { school, parent, rooms };
  } catch (err) {
    console.warn('Sanity fetch failed, using fallback data:', err);
    return fallback;
  }
}