import { useNavigate, useRouterState } from "@tanstack/react-router";

/**
 * Minimal compatibility shim for `wouter`'s useLocation hook, so pages
 * ported from the original app can keep using `[loc, setLocation]`.
 */
export function useLocation(): [string, (to: string) => void] {
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const setLocation = (to: string) => {
    navigate({ to });
  };
  return [pathname, setLocation];
}
