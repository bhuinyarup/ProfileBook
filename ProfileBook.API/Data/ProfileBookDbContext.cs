using Microsoft.EntityFrameworkCore;
using ProfileBook.API.Models;

namespace ProfileBook.API.Data
{
    public class ProfileBookDbContext : DbContext
    {
        public ProfileBookDbContext(DbContextOptions<ProfileBookDbContext> options)
            : base(options)
        {
        }

        public DbSet<User> Users { get; set; }
        public DbSet<Post> Posts { get; set; }
        public DbSet<Comment> Comments { get; set; }
        public DbSet<Like> Likes { get; set; }
        public DbSet<Message> Messages { get; set; }
        public DbSet<Report> Reports { get; set; }
        public DbSet<Group> Groups { get; set; }
        public DbSet<GroupMember> GroupMembers { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
{
    base.OnModelCreating(modelBuilder);

    modelBuilder.Entity<User>()
        .HasIndex(u => u.Email)
        .IsUnique();

    modelBuilder.Entity<User>()
        .HasIndex(u => u.Username)
        .IsUnique();

    modelBuilder.Entity<Post>()
        .HasIndex(p => p.Status);

    modelBuilder.Entity<Post>()
        .HasIndex(p => p.UserId);

    modelBuilder.Entity<Comment>()
        .HasIndex(c => c.PostId);

    modelBuilder.Entity<Like>()
        .HasIndex(l => new { l.PostId, l.UserId })
        .IsUnique();

    modelBuilder.Entity<Message>()
        .HasOne(m => m.Sender)
        .WithMany()
        .HasForeignKey(m => m.SenderId)
        .OnDelete(DeleteBehavior.Restrict);

    modelBuilder.Entity<Message>()
        .HasOne(m => m.Receiver)
        .WithMany()
        .HasForeignKey(m => m.ReceiverId)
        .OnDelete(DeleteBehavior.Restrict);

    modelBuilder.Entity<Report>()
        .HasOne(r => r.ReportedUser)
        .WithMany()
        .HasForeignKey(r => r.ReportedUserId)
        .OnDelete(DeleteBehavior.Restrict);

    modelBuilder.Entity<Report>()
        .HasOne(r => r.ReportingUser)
        .WithMany()
        .HasForeignKey(r => r.ReportingUserId)
        .OnDelete(DeleteBehavior.Restrict);

    modelBuilder.Entity<Comment>()
        .HasOne(c => c.Post)
        .WithMany()
        .HasForeignKey(c => c.PostId)
        .OnDelete(DeleteBehavior.Cascade);

    modelBuilder.Entity<Comment>()
        .HasOne(c => c.User)
        .WithMany()
        .HasForeignKey(c => c.UserId)
        .OnDelete(DeleteBehavior.Restrict);

    modelBuilder.Entity<Like>()
        .HasOne(l => l.Post)
        .WithMany()
        .HasForeignKey(l => l.PostId)
        .OnDelete(DeleteBehavior.Cascade);

    modelBuilder.Entity<Like>()
        .HasOne(l => l.User)
        .WithMany()
        .HasForeignKey(l => l.UserId)
        .OnDelete(DeleteBehavior.Restrict);
}
        }
    }
