from app import create_app, db

print("Starting script...")

app = create_app()
print("Flask app created.")

if __name__ == '__main__':
    print("Inside __main__ block.")
    with app.app_context():
        print("Entering app context.")
        db.create_all()  # Create database tables
        print("Database tables created.")
    print("Starting Flask server...")
    app.run(debug=True)

