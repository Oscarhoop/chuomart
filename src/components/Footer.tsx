import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="border-t bg-background">
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div className="space-y-4">
                        <div className="flex items-center space-x-2">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-lg">
                                C
                            </div>
                            <span className="text-lg font-bold">ChuoMart</span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                            Your trusted student-to-student marketplace across Kenyan universities.
                        </p>
                    </div>

                    {/* Browse */}
                    <div>
                        <h4 className="font-semibold mb-4">Browse</h4>
                        <ul className="space-y-2">
                            <li>
                                <Link to="/marketplace" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                    All Items
                                </Link>
                            </li>
                            <li>
                                <Link to="/marketplace" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                    Electronics
                                </Link>
                            </li>
                            <li>
                                <Link to="/marketplace" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                    Books
                                </Link>
                            </li>
                            <li>
                                <Link to="/marketplace" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                    Furniture
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h4 className="font-semibold mb-4">Support</h4>
                        <ul className="space-y-2">
                            <li>
                                <Link to="/marketplace" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                    Contact Us
                                </Link>
                            </li>
                            <li>
                                <Link to="/marketplace" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                    How It Works
                                </Link>
                            </li>
                            <li>
                                <Link to="/marketplace" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                    Safety Tips
                                </Link>
                            </li>
                            <li>
                                <Link to="/marketplace" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                    FAQ
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Account */}
                    <div>
                        <h4 className="font-semibold mb-4">Account</h4>
                        <ul className="space-y-2">
                            <li>
                                <Link to="/login" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                    Sign In
                                </Link>
                            </li>
                            <li>
                                <Link to="/register" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                    Create Account
                                </Link>
                            </li>
                            <li>
                                <Link to="/sell" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                    Sell an Item
                                </Link>
                            </li>
                            <li>
                                <Link to="/profile" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                    My Profile
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
                    © {new Date().getFullYear()} ChuoMart. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
