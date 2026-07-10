"use client";

import { useEffect, useRef } from "react";
import { useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet-routing-machine";

interface RoutingMachineProps {
  userPosition: [number, number] | null;
  destination: [number, number] | null;
  onRouteFound?: (distance: string, duration: string) => void;
  onRouteClear?: () => void;
}

export default function RoutingMachine({
  userPosition,
  destination,
  onRouteFound,
  onRouteClear,
}: RoutingMachineProps) {
  const map = useMap();
  const routingRef = useRef<L.Routing.Control | null>(null);

  useEffect(() => {
    if (!map) return;

    if (routingRef.current) {
      map.removeControl(routingRef.current);
      routingRef.current = null;
    }

    if (!userPosition || !destination) {
      onRouteClear?.();
      return;
    }

    const routing = L.Routing.control({
      waypoints: [
        L.latLng(userPosition[0], userPosition[1]),
        L.latLng(destination[0], destination[1]),
      ],
      routeWhileDragging: false,
      show: false,
      addWaypoints: false,
      fitSelectedRoutes: true,
      lineOptions: {
        styles: [{ color: "#3b82f6", weight: 5, opacity: 0.7 }],
        extendToWaypoints: true,
        missingRouteTolerance: 10,
      },
    });

    routing.on("routesfound", (e) => {
      const route = e.routes[0];
      if (route) {
        const distance = (route.summary.totalDistance / 1000).toFixed(1);
        const duration = Math.ceil(route.summary.totalTime / 60).toString();
        onRouteFound?.(`${distance} km`, `${duration} menit`);
      }
    });

    routing.addTo(map);
    routingRef.current = routing;

    return () => {
      if (routingRef.current) {
        map.removeControl(routingRef.current);
        routingRef.current = null;
      }
    };
  }, [map, userPosition, destination, onRouteFound, onRouteClear]);

  return null;
}
