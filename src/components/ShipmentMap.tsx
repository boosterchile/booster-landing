import { useState, useCallback, useMemo } from 'react';
import { GoogleMap, useJsApiLoader, DirectionsRenderer } from '@react-google-maps/api';
import { Loader2 } from 'lucide-react';

const containerStyle = {
    width: '100%',
    height: '100%',
    borderRadius: '2.5rem'
};

const center = {
    lat: -33.4489, // Santiago
    lng: -70.6693
};

const libraries: ("places" | "geometry" | "drawing" | "visualization")[] = ["places"];

export default function ShipmentMap() {
    const [, setMap] = useState<google.maps.Map | null>(null);
    const [directionsResponse, setDirectionsResponse] = useState<google.maps.DirectionsResult | null>(null);

    // Try to load the API key from environment
    const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

    const { isLoaded, loadError } = useJsApiLoader({
        id: 'google-map-script',
        googleMapsApiKey: apiKey,
        libraries
    });

    const calculateRoute = async () => {
        if (!window.google) return;

        // Create Directions Service
        const directionsService = new google.maps.DirectionsService();

        try {
            const results = await directionsService.route({
                origin: 'Santiago, Región Metropolitana',
                destination: 'Valparaíso, Valparaíso Region',
                travelMode: google.maps.TravelMode.DRIVING,
                provideRouteAlternatives: true, // Request alternative routes
            });

            setDirectionsResponse(results);
        } catch (error) {
            console.error("Error fetching directions:", error);
        }
    };

    const onLoad = useCallback(function callback(map: google.maps.Map) {
        setMap(map);
        calculateRoute();
    }, []);

    const onUnmount = useCallback(function callback(_map: google.maps.Map) {
        setMap(null);
    }, []);

    // Customize route appearance
    const directionsOptions = useMemo(() => {
        return {
            suppressMarkers: false,
            polylineOptions: {
                strokeColor: '#3b82f6', // Booster Blue for main route
                strokeWeight: 6,
                strokeOpacity: 0.8
            }
        };
    }, []);

    if (loadError) {
        return (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gray-100 rounded-[2.5rem] text-center p-8">
                <div className="bg-red-100 p-4 rounded-full mb-4">
                    <span className="text-3xl">🗺️</span>
                </div>
                <h3 className="text-xl font-bold text-nara-black mb-2">Error cargando Google Maps</h3>
                <p className="text-gray-500 text-sm mb-4">
                    Verifique que la API Key sea válida en su archivo .env.
                </p>
                <div className="bg-white p-3 rounded-lg border border-gray-200 text-xs font-mono text-gray-500">
                    VITE_GOOGLE_MAPS_API_KEY=...
                </div>
            </div>
        );
    }

    if (!isLoaded) {
        return (
            <div className="w-full h-full flex items-center justify-center bg-gray-100 rounded-[2.5rem]">
                <Loader2 className="w-8 h-8 text-accent-blue animate-spin" />
            </div>
        );
    }

    // Fallback if no key provided but loader "loaded" (happens sometimes with empty string in dev)
    if (!apiKey) {
        return (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gray-100 rounded-[2.5rem] text-center p-8 relative overflow-hidden">
                {/* Fallback Static Map Background to keep the look */}
                <div className="absolute inset-0 opacity-20" style={{
                    backgroundImage: 'url("https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Chile_relief_location_map.jpg/618px-Chile_relief_location_map.jpg")',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    filter: 'grayscale(100%)'
                }}></div>

                <div className="relative z-10 bg-white/90 backdrop-blur p-6 rounded-2xl shadow-xl max-w-sm">
                    <h3 className="text-lg font-bold text-nara-black mb-2">Configuración Requerida</h3>
                    <p className="text-gray-500 text-sm mb-4">
                        Para visualizar el mapa interactivo real y las rutas alternativas, agregue su API Key:
                    </p>
                    <code className="block bg-gray-50 p-2 rounded border border-gray-200 text-xs text-left mb-4 font-mono">
                        VITE_GOOGLE_MAPS_API_KEY=su_api_key
                    </code>
                    <p className="text-[10px] text-gray-400">
                        * El mapa estático se muestra por defecto en modo demo.
                    </p>
                </div>
            </div>
        )
    }

    return (
        <GoogleMap
            mapContainerStyle={containerStyle}
            center={center}
            zoom={9}
            onLoad={onLoad}
            onUnmount={onUnmount}
            options={{
                zoomControl: true,
                streetViewControl: false,
                mapTypeControl: false,
                fullscreenControl: false,
                styles: [
                    {
                        "elementType": "geometry",
                        "stylers": [{ "color": "#f5f5f5" }]
                    },
                    {
                        "featureType": "water",
                        "elementType": "geometry",
                        "stylers": [{ "color": "#c9c9c9" }]
                    },
                    {
                        "featureType": "road",
                        "elementType": "geometry",
                        "stylers": [{ "color": "#ffffff" }]
                    }
                ]
            }}
        >
            {directionsResponse && (
                <>
                    {/* Render Main Optimal Route */}
                    <DirectionsRenderer
                        directions={directionsResponse}
                        routeIndex={0} // Best route
                        options={{
                            ...directionsOptions,
                            polylineOptions: {
                                strokeColor: '#10b981', // Green for optimal/eco
                                strokeWeight: 6,
                                zIndex: 10
                            }
                        }}
                    />

                    {/* Render Alternative Routes (if any) */}
                    {directionsResponse.routes.length > 1 && directionsResponse.routes.slice(1).map((_, index) => (
                        <DirectionsRenderer
                            key={index}
                            directions={directionsResponse}
                            routeIndex={index + 1}
                            options={{
                                suppressMarkers: true,
                                polylineOptions: {
                                    strokeColor: '#ef4444', // Red for inefficient
                                    strokeOpacity: 0.4,
                                    strokeWeight: 4,
                                    zIndex: 1
                                }
                            }}
                        />
                    ))}
                </>
            )}
        </GoogleMap>
    );
}
