// AI ASSISTANCE: Ported with Claude (Anthropic) from Malika Ray's Replit AI prototype, and reviewed by Bobby Hughes.
// =============================================================================
// Public landing page - Malika (design and accessibility fixes)
// =============================================================================
// WHAT IT DOES
//   The first page a visitor sees at "/" before logging in: what the planner is for,
//   with buttons to log in or create an account.
//
// HOW IT CONNECTS
//   - App.tsx shows it at "/" when nobody is logged in. The buttons go to /login and
//     /sign-up, which App.tsx sends to AuthPage (features/auth).
//   - Styles: the .public-* rules in index.css ("Public landing page" section).
//
// CREDIT
//   Malika Ray - from her deployed Replit prototype: this page's layout, wording and styles,
//   and her WAVE accessibility fixes (darker text colors, larger small labels, and the
//   "Start your private planner" button pointing to log in so it isn't a redundant link).
//   Changed for the full build: the app name, "Log in" wording, and our section character.
// =============================================================================

import { Link } from 'wouter';
import { ArrowRight, Leaf, LockKeyhole } from 'lucide-react';
import { Character } from '@/components/Character';

export function PublicHome() {
  return (
    <main className="public-home">
      <header className="public-header">
        <div className="brand">
          <div className="brand-mark">
            <Leaf size={21} />
          </div>
          <div>
            <div className="brand-name">Student Wellness Planner</div>
            <div className="brand-caption">A softer kind of planner</div>
          </div>
        </div>
        <div>
          <Link href="/login" className="button ghost" data-testid="link-home-login">
            Log in
          </Link>
          <Link href="/sign-up" className="button primary" data-testid="link-home-signup">
            Create your account <ArrowRight size={15} />
          </Link>
        </div>
      </header>
      <section className="public-hero">
        <div className="public-copy">
          <div className="eyebrow">A private wellness &amp; campus-rhythm planner</div>
          <h1>Make room for you, too.</h1>
          <p>
            Notice how your days feel, keep your classes in view, and build a rhythm that leaves space to be
            human.
          </p>
          <div className="public-actions">
            {/* Points to log in (not sign-up) so it isn't a second link to the same place (WAVE fix). */}
            <Link href="/login" className="button primary" data-testid="link-home-start">
              Start your private planner <ArrowRight size={16} />
            </Link>
            <span>
              <LockKeyhole size={13} /> Your records are yours alone
            </span>
          </div>
        </div>
        <div className="public-art">
          <img src="/images/photo-dashboard.webp" alt="A quiet, leafy place to pause between classes" />
          <Character name="today" describe />
        </div>
      </section>
      <section className="public-details">
        <div>
          <span className="eyebrow">Small check-ins</span>
          <h2>Track what matters, without grading yourself.</h2>
        </div>
        <p>
          Sleep, stress, movement, meals, screen time, and a reflection when you want one. Your daily log is a
          pause, not a performance.
        </p>
        <p>
          Keep recurring classes in one gentle weekly view, then look back at private trends over time. Log in to
          keep your planner close across sessions.
        </p>
      </section>
    </main>
  );
}
