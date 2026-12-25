const Profile = ({
  className = "",
  ring = false,
  active = false,
  height = 30,
  width = 30,
}) => {
  return (
    <div>
      <div className="relative">
        <img
          height={height}
          width={width}
          className={`rounded-full ${ring ? "ring-1 ring-offset-1 ring-amber-50" : ""} ${className}`}
          src="https://images.unsplash.com/photo-1654110455429-cf322b40a906?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cHJvZmlsZSUyMGltYWdlfGVufDB8fDB8fHww"
        />
        {active && (
          <div className="bg-green-600 h-2 w-2 rounded-full absolute bottom-0.5 right-0"></div>
        )}
      </div>
    </div>
  );
};

export default Profile;
